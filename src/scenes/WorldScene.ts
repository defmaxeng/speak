import Phaser from 'phaser';
import { LanguageSystem } from '../systems/LanguageSystem';
import { PlayerSystem } from '../systems/PlayerSystem';
import { BusinessSystem } from '../systems/BusinessSystem';
import { DialogueSystem } from '../systems/DialogueSystem';
import { germanConfig, AREAS, NPCS, BUSINESSES, WORLD_LABELS } from '../data/german';
import type { NPCConversationExchange, Business } from '../types';

const WORLD_W = 3200;
const WORLD_H = 1800;
const ROAD_Y_TOP = 870;
const ROAD_Y_BOT = 930;

interface NPCSprite {
  id: string;
  sprite: Phaser.GameObjects.Sprite;
  nameText: Phaser.GameObjects.Text;
  roleText: Phaser.GameObjects.Text;
  bubbleBg: Phaser.GameObjects.Rectangle;
  bubbleText: Phaser.GameObjects.Text;
}

interface BuildingObj {
  id: string;
  rect: Phaser.GameObjects.Rectangle;
  label: Phaser.GameObjects.Text;
  ownedLabel: Phaser.GameObjects.Text | null;
}

export class WorldScene extends Phaser.Scene {
  // Systems
  private langSys!: LanguageSystem;
  private playerSys!: PlayerSystem;
  private bizSys!: BusinessSystem;
  private dialogueSys!: DialogueSystem;

  // Player
  private player!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd!: {
    W: Phaser.Input.Keyboard.Key;
    A: Phaser.Input.Keyboard.Key;
    S: Phaser.Input.Keyboard.Key;
    D: Phaser.Input.Keyboard.Key;
  };
  private eKey!: Phaser.Input.Keyboard.Key;

  // NPC sprites
  private npcSprites: NPCSprite[] = [];

  // Building objects
  private buildingObjs: BuildingObj[] = [];

  // HUD elements
  private hudLevelText!: Phaser.GameObjects.Text;
  private hudMoneyText!: Phaser.GameObjects.Text;
  private hudXPBar!: Phaser.GameObjects.Rectangle;
  private hudXPBg!: Phaser.GameObjects.Rectangle;
  private hudAreaText!: Phaser.GameObjects.Text;

  // Joystick state
  private joystickBase!: Phaser.GameObjects.Arc;
  private joystickThumb!: Phaser.GameObjects.Arc;
  private joystickActive = false;
  private joystickPointerId = -1;
  private joystickDx = 0;
  private joystickDy = 0;
  private joystickBaseX = 90;
  private joystickBaseY = 0;

  // Interaction state
  private nearbyNPCId: string | null = null;
  private nearbyBusinessId: string | null = null;
  private currentDialogueNPCId: string | null = null;
  private currentBusinessId: string | null = null;
  private currentExchange: NPCConversationExchange | null = null;
  private dialogueResultTimeout: number | null = null;

  // Area tracking
  private currentAreaId = 'strasse';
  private visitedAreas: Set<string> = new Set();

  // Vocab overlay state
  private vocabQueue: string[] = [];
  private vocabIndex = 0;

  // DOM elements
  private domDialoguePanel!: HTMLElement;
  private domDialogueNpcName!: HTMLElement;
  private domDialogueNpcRole!: HTMLElement;
  private domDialogueGerman!: HTMLElement;
  private domDialogueTranslation!: HTMLElement;
  private domDialogueHint!: HTMLElement;
  private domDialogueInput!: HTMLInputElement;
  private domDialogueResult!: HTMLElement;
  private domBusinessPanel!: HTMLElement;
  private domBusinessName!: HTMLElement;
  private domBusinessNameTrans!: HTMLElement;
  private domBusinessCost!: HTMLElement;
  private domBusinessIncome!: HTMLElement;
  private domBusinessLevel!: HTMLElement;
  private domBusinessStatus!: HTMLElement;
  private domBusinessBuyBtn!: HTMLButtonElement;
  private domPortfolioPanel!: HTMLElement;
  private domPortfolioList!: HTMLElement;
  private domPortfolioTotal!: HTMLElement;
  private domVocabOverlay!: HTMLElement;
  private domVocabAreaName!: HTMLElement;
  private domVocabWord!: HTMLElement;
  private domVocabTranslation!: HTMLElement;
  private domVocabPronunciation!: HTMLElement;
  private domVocabProgress!: HTMLElement;
  private domLevelupOverlay!: HTMLElement;
  private domLevelupNumber!: HTMLElement;
  private domLevelupVocabList!: HTMLElement;
  private domInteractHint!: HTMLElement;
  private domInteractButton!: HTMLButtonElement;
  private domTooltip!: HTMLElement;
  private domTtWord!: HTMLElement;
  private domTtTranslation!: HTMLElement;
  private domTtPronunciation!: HTMLElement;
  private domBackdrop!: HTMLElement;

  constructor() { super('WorldScene'); }

  create(): void {
    // Init systems
    this.langSys = new LanguageSystem(germanConfig);
    this.playerSys = new PlayerSystem();
    this.bizSys = new BusinessSystem();
    this.dialogueSys = new DialogueSystem();

    // World bounds
    this.physics.world.setBounds(0, 0, WORLD_W, WORLD_H);

    // Build world
    this.buildWorld();
    this.buildNPCs();
    this.buildBuildings();
    this.buildWorldLabels();
    this.buildPlayer();
    this.buildHUD();
    this.buildJoystick();

    // Camera
    this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);

    // Input
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.wasd = {
      W: this.input.keyboard!.addKey('W'),
      A: this.input.keyboard!.addKey('A'),
      S: this.input.keyboard!.addKey('S'),
      D: this.input.keyboard!.addKey('D'),
    };
    this.eKey = this.input.keyboard!.addKey('E');

    // Setup DOM
    this.initDOM();

    // Income timer
    this.time.addEvent({
      delay: 10000,
      loop: true,
      callback: this.collectIncome,
      callbackScope: this
    });

    // NPC bubble refresh
    this.time.addEvent({
      delay: 4000,
      loop: true,
      callback: this.refreshNPCBubbles,
      callbackScope: this
    });

    // Trigger first area intro
    this.enterArea('strasse');

    // Tooltip pointer move
    this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
      if (this.domTooltip.style.display === 'block') {
        this.positionTooltip(p.x, p.y);
      }
    });
  }

  // =====================================================================
  // WORLD BUILDING
  // =====================================================================

  private buildWorld(): void {
    // Zone backgrounds
    for (const area of AREAS) {
      this.add.rectangle(
        (area.xStart + area.xEnd) / 2,
        WORLD_H / 2,
        area.xEnd - area.xStart,
        WORLD_H,
        area.bgColor
      ).setDepth(0);
    }

    // Main road
    this.add.rectangle(WORLD_W / 2, (ROAD_Y_TOP + ROAD_Y_BOT) / 2, WORLD_W, ROAD_Y_BOT - ROAD_Y_TOP, 0x5a5a5a).setDepth(1);

    // Road markings (dashes)
    const dashW = 60, dashH = 6, dashGap = 40;
    for (let x = dashW / 2; x < WORLD_W; x += dashW + dashGap) {
      this.add.rectangle(x, (ROAD_Y_TOP + ROAD_Y_BOT) / 2, dashW, dashH, 0xdddd44).setDepth(2);
    }

    // Vertical connector roads
    const connectors = [550, 1100, 1650, 2200, 2750];
    for (const cx of connectors) {
      // North road
      this.add.rectangle(cx, ROAD_Y_TOP / 2, 40, ROAD_Y_TOP, 0x505050).setDepth(1);
      // South road
      this.add.rectangle(cx, ROAD_Y_BOT + (WORLD_H - ROAD_Y_BOT) / 2, 40, WORLD_H - ROAD_Y_BOT, 0x505050).setDepth(1);
    }

    // Zone dividers
    const dividers = [1100, 2200];
    const divColors = [0x8b6a2a, 0x3a5a8a];
    for (let i = 0; i < dividers.length; i++) {
      this.add.rectangle(dividers[i], WORLD_H / 2, 12, WORLD_H, divColors[i]).setDepth(3);
    }

    // Zone name banners
    for (const area of AREAS) {
      const cx = (area.xStart + area.xEnd) / 2;
      this.add.text(cx, 60, area.germanName, {
        fontSize: '28px', color: '#ffffff', fontFamily: 'Arial',
        fontStyle: 'bold', stroke: '#000000', strokeThickness: 4
      }).setOrigin(0.5).setDepth(4).setAlpha(0.7);

      this.add.text(cx, 96, area.englishName, {
        fontSize: '14px', color: '#aaaaaa', fontFamily: 'Arial',
        stroke: '#000000', strokeThickness: 3
      }).setOrigin(0.5).setDepth(4).setAlpha(0.5);
    }

    // Decorative trees / benches in zone 1
    const treePositions = [150, 280, 480, 640, 780, 960];
    for (const tx of treePositions) {
      const ty = tx % 200 === 0 ? 580 : 1100;
      // trunk
      this.add.rectangle(tx, ty + 20, 12, 30, 0x6b4a2a).setDepth(2);
      // canopy
      this.add.circle(tx, ty - 10, 28, 0x2d6b2d).setDepth(2);
    }

    // Market stalls zone 2
    const stallPos = [[1300, 600], [1500, 600], [1700, 600], [1850, 600], [1300, 1150], [1600, 1150]];
    for (const [sx, sy] of stallPos) {
      this.add.rectangle(sx, sy, 80, 60, 0xd4a444, 0.8).setDepth(2);
      this.add.rectangle(sx, sy - 40, 100, 12, 0xe05020).setDepth(3);
    }
  }

  private buildNPCs(): void {
    for (const npcData of NPCS) {
      const colorKey = `npc_${npcData.color.toString(16)}`;
      if (!this.textures.exists(colorKey)) {
        const g = this.make.graphics({ x: 0, y: 0, add: false } as Phaser.Types.GameObjects.Graphics.Options & { add: boolean });
        g.fillStyle(npcData.color, 1);
        g.fillCircle(20, 20, 20);
        g.fillStyle(0x000000, 0.3);
        g.fillCircle(20, 32, 8);
        g.fillStyle(0xffd9b3, 1);
        g.fillCircle(20, 14, 8);
        g.generateTexture(colorKey, 40, 40);
        g.destroy();
      }

      const sprite = this.physics.add.sprite(npcData.worldX, npcData.worldY, colorKey)
        .setDepth(6)
        .setImmovable(true);
      (sprite.body as Phaser.Physics.Arcade.Body).setAllowGravity(false);

      const nameText = this.add.text(npcData.worldX, npcData.worldY - 50, npcData.name, {
        fontSize: '13px', color: '#ffffff', fontFamily: 'Arial',
        fontStyle: 'bold', stroke: '#000000', strokeThickness: 3
      }).setOrigin(0.5).setDepth(7);

      const roleText = this.add.text(npcData.worldX, npcData.worldY - 37, npcData.role, {
        fontSize: '10px', color: '#aaaaaa', fontFamily: 'Arial',
        stroke: '#000000', strokeThickness: 2
      }).setOrigin(0.5).setDepth(7);

      // Speech bubble
      const bubble = this.dialogueSys.getBubbleSentence(npcData.id, 1);
      const bubbleText = this.add.text(npcData.worldX, npcData.worldY - 90, bubble.german, {
        fontSize: '11px', color: '#222222', fontFamily: 'Arial',
        wordWrap: { width: 160 }
      }).setOrigin(0.5).setDepth(9);

      const bw = Math.max(120, bubbleText.width + 20);
      const bh = bubbleText.height + 14;
      const bubbleBg = this.add.rectangle(npcData.worldX, npcData.worldY - 90, bw, bh, 0xffffff, 0.92)
        .setDepth(8)
        .setInteractive({ useHandCursor: false });

      // Tooltip on bubble hover
      bubbleBg.on('pointerover', (p: Phaser.Input.Pointer) => {
        this.showTooltip(p.x, p.y, bubble.german, bubble.english, '');
      });
      bubbleBg.on('pointerout', () => { this.hideTooltip(); });

      this.npcSprites.push({ id: npcData.id, sprite, nameText, roleText, bubbleBg, bubbleText });
    }
  }

  private buildBuildings(): void {
    for (const biz of this.bizSys.getBusinesses()) {
      const rect = this.add.rectangle(biz.worldX, biz.worldY, biz.width, biz.height, biz.color)
        .setDepth(5);

      // Roof line accent
      this.add.rectangle(biz.worldX, biz.worldY - biz.height / 2 + 6, biz.width, 12, Phaser.Display.Color.IntegerToColor(biz.color).darken(30).color)
        .setDepth(5);

      // Windows
      const winCols = Math.floor(biz.width / 30);
      const winRows = Math.floor(biz.height / 30);
      for (let r = 0; r < winRows; r++) {
        for (let c = 0; c < winCols; c++) {
          const wx = biz.worldX - biz.width / 2 + 15 + c * 30;
          const wy = biz.worldY - biz.height / 2 + 20 + r * 30;
          this.add.rectangle(wx, wy, 14, 14, 0xaaddff, 0.6).setDepth(6);
        }
      }

      // Door
      this.add.rectangle(biz.worldX, biz.worldY + biz.height / 2 - 15, 20, 30, 0x3a2a1a).setDepth(6);

      // Static physics body
      this.physics.add.existing(rect, true);

      // Label
      const label = this.add.text(biz.worldX, biz.worldY - biz.height / 2 - 14, biz.name, {
        fontSize: '12px', color: '#ffd040', fontFamily: 'Arial',
        fontStyle: 'bold', stroke: '#000000', strokeThickness: 3,
        wordWrap: { width: biz.width + 20 }
      }).setOrigin(0.5).setDepth(7);

      // Interactive hover on label + rect
      rect.setInteractive({ useHandCursor: true });
      rect.on('pointerover', (p: Phaser.Input.Pointer) => {
        this.showTooltip(p.x, p.y, biz.name, biz.nameTranslation, `Cost: €${biz.cost} | €${biz.incomePerMinute}/min | Lv.${biz.requiredLevel}`);
      });
      rect.on('pointerout', () => { this.hideTooltip(); });

      this.buildingObjs.push({ id: biz.id, rect, label, ownedLabel: null });

      // Physics collider with player added after player created
    }
  }

  private buildWorldLabels(): void {
    for (const wl of WORLD_LABELS) {
      const r = this.add.rectangle(wl.worldX, wl.worldY, wl.width, wl.height, wl.color, 0.8)
        .setDepth(3)
        .setInteractive({ useHandCursor: false });

      const t = this.add.text(wl.worldX, wl.worldY - wl.height / 2 - 12, wl.germanLabel, {
        fontSize: '11px', color: '#ffffff', fontFamily: 'Arial',
        stroke: '#000000', strokeThickness: 2
      }).setOrigin(0.5).setDepth(4);

      r.on('pointerover', (p: Phaser.Input.Pointer) => {
        this.showTooltip(p.x, p.y, wl.germanLabel, wl.translation, wl.pronunciation);
      });
      r.on('pointerout', () => { this.hideTooltip(); });

      t.setInteractive();
      t.on('pointerover', (p: Phaser.Input.Pointer) => {
        this.showTooltip(p.x, p.y, wl.germanLabel, wl.translation, wl.pronunciation);
      });
      t.on('pointerout', () => { this.hideTooltip(); });
    }
  }

  private buildPlayer(): void {
    if (!this.textures.exists('player_tex')) {
      const g = this.make.graphics({ x: 0, y: 0, add: false } as Phaser.Types.GameObjects.Graphics.Options & { add: boolean });
      g.fillStyle(0xffffff, 1);
      g.fillCircle(16, 16, 16);
      g.fillStyle(0x4a9eff, 1);
      g.fillCircle(16, 16, 12);
      g.fillStyle(0xffffff, 1);
      g.fillCircle(16, 10, 5);
      g.generateTexture('player_tex', 32, 32);
      g.destroy();
    }

    this.player = this.physics.add.sprite(200, 900, 'player_tex')
      .setDepth(10)
      .setCollideWorldBounds(true);

    const body = this.player.body as Phaser.Physics.Arcade.Body;
    body.setMaxVelocity(200, 200);
    body.setDrag(800, 800);

    // Add colliders with buildings
    for (const bObj of this.buildingObjs) {
      this.physics.add.collider(this.player, bObj.rect);
    }

    // Player name tag
    this.add.text(0, 0, '').setDepth(0); // placeholder to keep ordering
  }

  private buildHUD(): void {
    const depth = 20;

    // Top-left panel background
    const hudBg = this.add.rectangle(10, 10, 200, 80, 0x0a0c1c, 0.85)
      .setOrigin(0, 0)
      .setScrollFactor(0)
      .setDepth(depth);
    hudBg.setStrokeStyle(1, 0x334466);

    // Level
    this.hudLevelText = this.add.text(20, 18, 'Lv.1', {
      fontSize: '20px', color: '#4a9eff', fontFamily: 'Arial', fontStyle: 'bold'
    }).setScrollFactor(0).setDepth(depth + 1);

    // XP Bar background
    this.hudXPBg = this.add.rectangle(20, 48, 160, 12, 0x222233)
      .setOrigin(0, 0.5)
      .setScrollFactor(0)
      .setDepth(depth + 1);

    // XP Bar fill
    this.hudXPBar = this.add.rectangle(20, 48, 0, 10, 0x4a9eff)
      .setOrigin(0, 0.5)
      .setScrollFactor(0)
      .setDepth(depth + 2);

    // Money
    this.hudMoneyText = this.add.text(20, 62, '€10.00', {
      fontSize: '14px', color: '#d4a020', fontFamily: 'Arial', fontStyle: 'bold'
    }).setScrollFactor(0).setDepth(depth + 1);

    // Area name (top center)
    this.hudAreaText = this.add.text(
      this.scale.width / 2, 16, 'Die Straße', {
      fontSize: '16px', color: '#ffffff', fontFamily: 'Arial',
      fontStyle: 'bold', stroke: '#000000', strokeThickness: 3,
      backgroundColor: 'rgba(10,12,28,0.6)',
      padding: { x: 10, y: 4 }
    }
    ).setOrigin(0.5, 0).setScrollFactor(0).setDepth(depth + 1);

    // Portfolio button (bottom right)
    const portBg = this.add.rectangle(
      this.scale.width - 80, this.scale.height - 30, 140, 36, 0x1a2a3a, 0.9
    ).setScrollFactor(0).setDepth(depth).setInteractive({ useHandCursor: true });
    portBg.setStrokeStyle(1, 0xd4a020);

    this.add.text(
      this.scale.width - 80, this.scale.height - 30, 'Portfolio', {
      fontSize: '14px', color: '#d4a020', fontFamily: 'Arial', fontStyle: 'bold'
    }
    ).setOrigin(0.5).setScrollFactor(0).setDepth(depth + 1);

    portBg.on('pointerdown', () => { this.openPortfolio(); });
    portBg.on('pointerover', () => { portBg.setAlpha(0.7); });
    portBg.on('pointerout', () => { portBg.setAlpha(1); });

    // Listen for resize
    this.scale.on('resize', this.onResize, this);
  }

  private onResize(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    this.hudAreaText.setPosition(w / 2, 16);
    this.joystickBaseY = h - 90;
  }

  private buildJoystick(): void {
    const h = this.scale.height;
    this.joystickBaseX = 90;
    this.joystickBaseY = h - 90;

    this.joystickBase = this.add.circle(this.joystickBaseX, this.joystickBaseY, 55, 0x000000, 0.35)
      .setScrollFactor(0)
      .setDepth(25);
    this.joystickBase.setStrokeStyle(2, 0x4a9eff, 0.5);

    this.joystickThumb = this.add.circle(this.joystickBaseX, this.joystickBaseY, 25, 0xffffff, 0.6)
      .setScrollFactor(0)
      .setDepth(26);

    this.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
      const dx = p.x - this.joystickBaseX;
      const dy = p.y - this.joystickBaseY;
      if (!this.joystickActive && Math.sqrt(dx * dx + dy * dy) <= 110) {
        this.joystickActive = true;
        this.joystickPointerId = p.id;
      }
    });

    this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
      if (this.joystickActive && p.id === this.joystickPointerId) {
        const dx = p.x - this.joystickBaseX;
        const dy = p.y - this.joystickBaseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 55;
        if (dist > 0) {
          const clampedDist = Math.min(dist, maxDist);
          const nx = (dx / dist) * clampedDist;
          const ny = (dy / dist) * clampedDist;
          this.joystickThumb.setPosition(this.joystickBaseX + nx, this.joystickBaseY + ny);
          this.joystickDx = nx / maxDist;
          this.joystickDy = ny / maxDist;
        }
      }
    });

    const releaseJoystick = (p: Phaser.Input.Pointer) => {
      if (p.id === this.joystickPointerId) {
        this.joystickActive = false;
        this.joystickPointerId = -1;
        this.joystickDx = 0;
        this.joystickDy = 0;
        this.joystickThumb.setPosition(this.joystickBaseX, this.joystickBaseY);
      }
    };

    this.input.on('pointerup', releaseJoystick);
    this.input.on('pointerupoutside', releaseJoystick);
  }

  // =====================================================================
  // UPDATE
  // =====================================================================

  update(): void {
    this.handleMovement();
    this.detectArea();
    this.detectProximity();
    this.handleEKey();
    this.updateHUD();
    this.updateNPCVisuals();
  }

  private handleMovement(): void {
    const speed = 150;
    let vx = 0, vy = 0;

    if (this.cursors.left.isDown || this.wasd.A.isDown) vx = -speed;
    else if (this.cursors.right.isDown || this.wasd.D.isDown) vx = speed;

    if (this.cursors.up.isDown || this.wasd.W.isDown) vy = -speed;
    else if (this.cursors.down.isDown || this.wasd.S.isDown) vy = speed;

    if (this.joystickActive) {
      vx = this.joystickDx * speed;
      vy = this.joystickDy * speed;
    }

    this.player.setVelocity(vx, vy);
  }

  private detectArea(): void {
    const px = this.player.x;
    for (const area of AREAS) {
      if (px >= area.xStart && px < area.xEnd) {
        if (area.id !== this.currentAreaId) {
          this.currentAreaId = area.id;
          this.hudAreaText.setText(area.germanName);
          if (!this.visitedAreas.has(area.id)) {
            this.enterArea(area.id);
          }
        }
        break;
      }
    }
  }

  private detectProximity(): void {
    const px = this.player.x;
    const py = this.player.y;

    // NPCs
    let foundNPC: string | null = null;
    for (const ns of this.npcSprites) {
      const npcData = NPCS.find(n => n.id === ns.id);
      if (!npcData) continue;
      if (npcData.minLevel > this.playerSys.getLevel()) continue;
      const dx = px - ns.sprite.x;
      const dy = py - ns.sprite.y;
      if (Math.sqrt(dx * dx + dy * dy) < 80) {
        foundNPC = ns.id;
        break;
      }
    }

    // Businesses
    let foundBiz: string | null = null;
    for (const bObj of this.buildingObjs) {
      const biz = this.bizSys.getBusiness(bObj.id);
      if (!biz) continue;
      const dx = px - biz.worldX;
      const dy = py - biz.worldY;
      if (Math.sqrt(dx * dx + dy * dy) < 100) {
        foundBiz = bObj.id;
        break;
      }
    }

    this.nearbyNPCId = foundNPC;
    this.nearbyBusinessId = foundBiz;

    // Show interact hint
    const hint = this.domInteractHint;
    if (foundNPC) {
      hint.textContent = 'Press E or click Interact to talk';
      hint.style.display = 'block';
      this.domInteractButton.textContent = 'Talk';
      this.domInteractButton.style.display = 'block';
    } else if (foundBiz) {
      hint.textContent = 'Press E or click Interact to inspect';
      hint.style.display = 'block';
      this.domInteractButton.textContent = 'Inspect';
      this.domInteractButton.style.display = 'block';
    } else {
      hint.style.display = 'none';
      this.domInteractButton.style.display = 'none';
    }
  }

  private handleEKey(): void {
    if (Phaser.Input.Keyboard.JustDown(this.eKey)) {
      this.tryInteract();
    }
  }

  private tryInteract(): void {
    console.log('[interact] called. nearbyNPC:', this.nearbyNPCId, 'nearbyBiz:', this.nearbyBusinessId);

    if (this.domDialoguePanel.classList.contains('visible')) {
      console.log('[interact] blocked: dialogue panel open');
      return;
    }
    if (window.getComputedStyle(this.domBusinessPanel).display !== 'none') {
      console.log('[interact] blocked: business panel open');
      return;
    }
    if (window.getComputedStyle(this.domPortfolioPanel).display !== 'none') {
      console.log('[interact] blocked: portfolio panel open');
      return;
    }

    if (this.nearbyNPCId) {
      console.log('[interact] opening dialogue for', this.nearbyNPCId);
      this.openDialogue(this.nearbyNPCId);
    } else if (this.nearbyBusinessId) {
      console.log('[interact] opening business for', this.nearbyBusinessId);
      this.openBusiness(this.nearbyBusinessId);
    } else {
      console.log('[interact] nothing nearby');
    }
  }

  private updateHUD(): void {
    this.hudLevelText.setText(`Lv.${this.playerSys.getLevel()}`);
    this.hudMoneyText.setText(`€${this.playerSys.getMoney().toFixed(2)}`);

    const pct = this.playerSys.getXPPercent() / 100;
    this.hudXPBar.width = 160 * pct;
  }

  private updateNPCVisuals(): void {
    for (const ns of this.npcSprites) {
      // Idle bob animation
      ns.sprite.y = ns.sprite.y; // keep position
      const t = this.time.now / 1000;
      const baseNpc = NPCS.find(n => n.id === ns.id);
      if (!baseNpc) continue;
      const bobOffset = Math.sin(t * 1.5 + baseNpc.worldX * 0.01) * 2;
      ns.sprite.setY(baseNpc.worldY + bobOffset);
      ns.nameText.setY(baseNpc.worldY - 50 + bobOffset);
      ns.roleText.setY(baseNpc.worldY - 37 + bobOffset);
      ns.bubbleBg.setY(baseNpc.worldY - 90 + bobOffset);
      ns.bubbleText.setY(baseNpc.worldY - 90 + bobOffset);
    }
  }

  // =====================================================================
  // AREA ENTRY
  // =====================================================================

  private enterArea(areaId: string): void {
    this.visitedAreas.add(areaId);
    const area = AREAS.find(a => a.id === areaId);
    if (!area) return;

    // Collect vocab entries to show
    const vocabEntries = this.langSys.getVocabByWords(area.introVocab);
    if (vocabEntries.length === 0) return;

    this.vocabQueue = area.introVocab;
    this.vocabIndex = 0;

    // Delay slightly so world loads first
    this.time.delayedCall(800, () => {
      this.showVocabCard();
    });
  }

  private showVocabCard(): void {
    if (this.vocabIndex >= this.vocabQueue.length) {
      this.domVocabOverlay.style.display = 'none';
      return;
    }

    const word = this.vocabQueue[this.vocabIndex];
    const entry = this.langSys.getVocabByWords([word])[0];
    if (!entry) {
      this.vocabIndex++;
      this.showVocabCard();
      return;
    }

    const area = AREAS.find(a => a.introVocab.includes(word) || a.id === this.currentAreaId);

    this.domVocabAreaName.textContent = area ? area.germanName : '';
    this.domVocabWord.textContent = entry.word;
    this.domVocabTranslation.textContent = entry.translation;
    this.domVocabPronunciation.textContent = entry.pronunciation;
    this.domVocabProgress.textContent = `${this.vocabIndex + 1} / ${this.vocabQueue.length}`;

    this.domVocabOverlay.style.display = 'flex';

    this.playerSys.learnVocab(entry.word);
  }

  private nextVocabCard(): void {
    this.vocabIndex++;
    this.showVocabCard();
  }

  // =====================================================================
  // DIALOGUE
  // =====================================================================

  private openDialogue(npcId: string): void {
    const npc = this.dialogueSys.getNPC(npcId);
    if (!npc) return;

    const exchange = this.dialogueSys.getCurrentExchange(npcId, this.playerSys.getLevel());
    if (!exchange) {
      console.log('[dialogue] no exchange for npc', npcId, 'at level', this.playerSys.getLevel());
      return;
    }

    this.currentDialogueNPCId = npcId;
    this.currentExchange = exchange;

    this.domDialogueNpcName.textContent = npc.name;
    this.domDialogueNpcRole.textContent = npc.role;
    this.domDialogueGerman.textContent = exchange.npcSays;
    this.domDialogueTranslation.textContent = exchange.npcSaysTranslation;
    this.domDialogueHint.textContent = exchange.hint;
    this.domDialogueInput.value = '';
    this.domDialogueResult.style.display = 'none';
    this.domDialogueResult.className = '';
    this.domDialogueResult.textContent = '';

    this.domDialoguePanel.classList.add('visible');

    // Focus input after transition
    setTimeout(() => { this.domDialogueInput.focus(); }, 350);
  }

  private closeDialogue(): void {
    this.domDialoguePanel.classList.remove('visible');
    this.domDialogueInput.value = '';
    this.domDialogueResult.style.display = 'none';
    this.currentDialogueNPCId = null;
    this.currentExchange = null;
    if (this.dialogueResultTimeout !== null) {
      clearTimeout(this.dialogueResultTimeout);
      this.dialogueResultTimeout = null;
    }
    // Re-enable Phaser keyboard so E / WASD work again after dialogue closes
    this.domDialogueInput.blur();
    if (this.input.keyboard) this.input.keyboard.enabled = true;
  }

  private submitDialogue(): void {
    if (!this.currentDialogueNPCId || !this.currentExchange) return;

    const input = this.domDialogueInput.value;
    const { result, feedback } = this.langSys.evaluate(
      input,
      this.currentExchange.expectedResponses,
      this.currentExchange.keyWords
    );

    // Show result
    this.domDialogueResult.textContent = feedback;
    this.domDialogueResult.className = result;
    this.domDialogueResult.style.display = 'block';

    const npcId = this.currentDialogueNPCId;
    const exchange = this.currentExchange;

    if (result === 'correct') {
      const leveledUp = this.playerSys.addXP(exchange.xpReward);
      this.playerSys.addMoney(exchange.moneyReward);
      this.playerSys.incrementSentences();

      // Mark keywords as learned
      for (const kw of exchange.keyWords) {
        this.playerSys.useVocabCorrectly(kw);
      }

      // Advance NPC exchange
      this.dialogueSys.advanceExchange(npcId, this.playerSys.getLevel());
      this.refreshNPCBubble(npcId);

      if (leveledUp) {
        if (this.dialogueResultTimeout !== null) clearTimeout(this.dialogueResultTimeout);
        this.dialogueResultTimeout = window.setTimeout(() => {
          this.closeDialogue();
          this.showLevelUp();
        }, 1500);
      } else {
        if (this.dialogueResultTimeout !== null) clearTimeout(this.dialogueResultTimeout);
        this.dialogueResultTimeout = window.setTimeout(() => {
          this.closeDialogue();
        }, 2000);
      }
    } else if (result === 'partial') {
      const leveledUp = this.playerSys.addXP(Math.floor(exchange.xpReward / 2));
      this.playerSys.incrementSentences();
      if (leveledUp) {
        if (this.dialogueResultTimeout !== null) clearTimeout(this.dialogueResultTimeout);
        this.dialogueResultTimeout = window.setTimeout(() => {
          this.closeDialogue();
          this.showLevelUp();
        }, 2500);
      } else {
        if (this.dialogueResultTimeout !== null) clearTimeout(this.dialogueResultTimeout);
        this.dialogueResultTimeout = window.setTimeout(() => {
          this.closeDialogue();
        }, 3000);
      }
    } else {
      // wrong — just show error, don't close immediately
      if (this.dialogueResultTimeout !== null) clearTimeout(this.dialogueResultTimeout);
      this.dialogueResultTimeout = window.setTimeout(() => {
        this.domDialogueResult.style.display = 'none';
        this.domDialogueInput.value = '';
        this.domDialogueInput.focus();
      }, 3000);
    }
  }

  // =====================================================================
  // BUSINESS
  // =====================================================================

  private openBusiness(bizId: string): void {
    const biz = this.bizSys.getBusiness(bizId);
    if (!biz) return;

    this.currentBusinessId = bizId;

    this.domBusinessName.textContent = biz.name;
    this.domBusinessNameTrans.textContent = biz.nameTranslation;
    this.domBusinessCost.textContent = `€${biz.cost}`;
    this.domBusinessIncome.textContent = `€${biz.incomePerMinute}/min`;
    this.domBusinessLevel.textContent = `${biz.requiredLevel}`;

    if (biz.owned) {
      this.domBusinessStatus.textContent = 'You own this business! ★';
      this.domBusinessStatus.style.color = '#5eff8a';
      this.domBusinessBuyBtn.disabled = true;
      this.domBusinessBuyBtn.textContent = 'Owned ✓';
    } else {
      const check = this.bizSys.canBuy(bizId, this.playerSys.getMoney(), this.playerSys.getLevel());
      if (check.canBuy) {
        this.domBusinessStatus.textContent = '';
        this.domBusinessBuyBtn.disabled = false;
        this.domBusinessBuyBtn.textContent = `Buy for €${biz.cost}`;
      } else {
        this.domBusinessStatus.textContent = check.reason;
        this.domBusinessStatus.style.color = '#ff6060';
        this.domBusinessBuyBtn.disabled = true;
        this.domBusinessBuyBtn.textContent = 'Cannot Buy';
      }
    }

    this.domBackdrop.style.display = 'block';
    this.domBusinessPanel.style.display = 'block';
  }

  private hideBusiness(): void {
    this.domBusinessPanel.style.display = 'none';
    this.domBackdrop.style.display = 'none';
    this.currentBusinessId = null;
  }

  private buyCurrentBusiness(): void {
    if (!this.currentBusinessId) return;
    const biz = this.bizSys.getBusiness(this.currentBusinessId);
    if (!biz) return;

    const check = this.bizSys.canBuy(this.currentBusinessId, this.playerSys.getMoney(), this.playerSys.getLevel());
    if (!check.canBuy) {
      this.domBusinessStatus.textContent = check.reason;
      return;
    }

    this.playerSys.spendMoney(biz.cost);
    this.bizSys.buy(this.currentBusinessId);

    // Update visual
    this.markBuildingOwned(this.currentBusinessId);

    this.hideBusiness();

    // Show floating confirmation
    this.showFloatingText(this.player.x, this.player.y - 30, `Bought ${biz.name}!`, '#ffd040');
  }

  private markBuildingOwned(bizId: string): void {
    const bObj = this.buildingObjs.find(b => b.id === bizId);
    if (!bObj) return;
    if (bObj.ownedLabel) return;

    const biz = this.bizSys.getBusiness(bizId);
    if (!biz) return;

    bObj.ownedLabel = this.add.text(biz.worldX, biz.worldY, '★ Owned', {
      fontSize: '14px', color: '#ffd040', fontFamily: 'Arial',
      fontStyle: 'bold', stroke: '#000000', strokeThickness: 3
    }).setOrigin(0.5).setDepth(8);
  }

  // =====================================================================
  // PORTFOLIO
  // =====================================================================

  private openPortfolio(): void {
    const owned = this.bizSys.getOwnedBusinesses();
    this.domPortfolioList.innerHTML = '';

    if (owned.length === 0) {
      const li = document.createElement('li');
      li.innerHTML = '<span class="empty-msg">No businesses owned yet.</span>';
      this.domPortfolioList.appendChild(li);
    } else {
      for (const biz of owned) {
        const li = document.createElement('li');
        li.innerHTML = `<span class="biz-name">${biz.name}</span><span class="biz-income">€${biz.incomePerMinute}/min</span>`;
        this.domPortfolioList.appendChild(li);
      }
    }

    const total = this.bizSys.getTotalIncomePerMinute();
    this.domPortfolioTotal.innerHTML = `<span>Total Income</span><span id="portfolio-total-income">€${total}/min</span>`;

    this.domBackdrop.style.display = 'block';
    this.domPortfolioPanel.style.display = 'block';
  }

  private hidePortfolio(): void {
    this.domPortfolioPanel.style.display = 'none';
    this.domBackdrop.style.display = 'none';
  }

  // =====================================================================
  // LEVEL UP
  // =====================================================================

  private showLevelUp(): void {
    const level = this.playerSys.getLevel();
    this.domLevelupNumber.textContent = String(level);

    // List new vocab at this level
    const newVocab = this.langSys.getVocabByLevel(level);
    this.domLevelupVocabList.innerHTML = '';
    for (const v of newVocab) {
      const li = document.createElement('li');
      li.textContent = `${v.word} — ${v.translation}`;
      this.domLevelupVocabList.appendChild(li);
      this.playerSys.learnVocab(v.word);
    }

    this.domLevelupOverlay.style.display = 'flex';
  }

  private hideLevelUp(): void {
    this.domLevelupOverlay.style.display = 'none';
  }

  // =====================================================================
  // INCOME
  // =====================================================================

  private collectIncome(): void {
    const income = this.bizSys.collectIncome();
    if (income > 0) {
      this.playerSys.addMoney(income);
      this.showFloatingText(this.player.x, this.player.y - 40, `+€${income.toFixed(2)}`, '#5eff8a');
    }
  }

  private showFloatingText(x: number, y: number, text: string, color: string): void {
    const t = this.add.text(x, y, text, {
      fontSize: '18px', color, fontFamily: 'Arial',
      fontStyle: 'bold', stroke: '#000000', strokeThickness: 3
    }).setOrigin(0.5).setDepth(30);

    this.tweens.add({
      targets: t,
      y: y - 60,
      alpha: 0,
      duration: 1500,
      ease: 'Power2',
      onComplete: () => { t.destroy(); }
    });
  }

  // =====================================================================
  // NPC BUBBLES
  // =====================================================================

  private refreshNPCBubbles(): void {
    for (const ns of this.npcSprites) {
      this.refreshNPCBubble(ns.id);
    }
  }

  private refreshNPCBubble(npcId: string): void {
    const ns = this.npcSprites.find(n => n.id === npcId);
    if (!ns) return;

    const bubble = this.dialogueSys.getBubbleSentence(npcId, this.playerSys.getLevel());
    ns.bubbleText.setText(bubble.german);

    const bw = Math.max(120, ns.bubbleText.width + 20);
    const bh = ns.bubbleText.height + 14;
    ns.bubbleBg.width = bw;
    ns.bubbleBg.height = bh;
  }

  // =====================================================================
  // TOOLTIP
  // =====================================================================

  private showTooltip(screenX: number, screenY: number, word: string, translation: string, pronunciation: string): void {
    this.domTtWord.textContent = word;
    this.domTtTranslation.textContent = translation;
    this.domTtPronunciation.textContent = pronunciation;
    this.domTooltip.style.display = 'block';
    this.positionTooltip(screenX, screenY);
  }

  private hideTooltip(): void {
    this.domTooltip.style.display = 'none';
  }

  private positionTooltip(sx: number, sy: number): void {
    const pad = 14;
    const tw = this.domTooltip.offsetWidth || 160;
    const th = this.domTooltip.offsetHeight || 70;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let lx = sx + pad;
    let ly = sy - th - pad;
    if (lx + tw > vw) lx = sx - tw - pad;
    if (ly < 0) ly = sy + pad;
    if (lx < 0) lx = pad;
    if (ly + th > vh) ly = vh - th - pad;

    this.domTooltip.style.left = `${lx}px`;
    this.domTooltip.style.top = `${ly}px`;
  }

  // =====================================================================
  // DOM INIT
  // =====================================================================

  private initDOM(): void {
    const get = (id: string): HTMLElement => {
      const el = document.getElementById(id);
      if (!el) throw new Error(`DOM element #${id} not found`);
      return el;
    };

    this.domDialoguePanel = get('dialogue-panel');
    this.domDialogueNpcName = get('dialogue-npc-name');
    this.domDialogueNpcRole = get('dialogue-npc-role');
    this.domDialogueGerman = get('dialogue-german');
    this.domDialogueTranslation = get('dialogue-translation');
    this.domDialogueHint = get('dialogue-hint');
    this.domDialogueInput = get('dialogue-input') as HTMLInputElement;
    this.domDialogueResult = get('dialogue-result');
    this.domBusinessPanel = get('business-panel');
    this.domBusinessName = get('business-name');
    this.domBusinessNameTrans = get('business-name-translation');
    this.domBusinessCost = get('business-cost');
    this.domBusinessIncome = get('business-income');
    this.domBusinessLevel = get('business-level');
    this.domBusinessStatus = get('business-status-msg');
    this.domBusinessBuyBtn = get('business-buy-btn') as HTMLButtonElement;
    this.domPortfolioPanel = get('portfolio-panel');
    this.domPortfolioList = get('portfolio-list');
    this.domPortfolioTotal = get('portfolio-total');
    this.domVocabOverlay = get('vocab-overlay');
    this.domVocabAreaName = get('vocab-area-name');
    this.domVocabWord = get('vocab-word');
    this.domVocabTranslation = get('vocab-translation');
    this.domVocabPronunciation = get('vocab-pronunciation');
    this.domVocabProgress = get('vocab-progress');
    this.domLevelupOverlay = get('levelup-overlay');
    this.domLevelupNumber = get('levelup-number');
    this.domLevelupVocabList = get('levelup-vocab-list');
    this.domInteractHint = get('interact-hint');
    this.domInteractButton = get('interact-btn') as HTMLButtonElement;
    this.domTooltip = get('tooltip');
    this.domTtWord = get('tt-word');
    this.domTtTranslation = get('tt-translation');
    this.domTtPronunciation = get('tt-pronunciation');
    this.domBackdrop = get('modal-backdrop');

    // Wire events
    get('dialogue-submit').addEventListener('click', () => { this.submitDialogue(); });
    this.domDialogueInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { this.submitDialogue(); }
    });
    get('dialogue-close').addEventListener('click', () => { this.closeDialogue(); });
    get('business-buy-btn').addEventListener('click', () => { this.buyCurrentBusiness(); });
    get('business-close').addEventListener('click', () => { this.hideBusiness(); });
    get('portfolio-close').addEventListener('click', () => { this.hidePortfolio(); });
    get('vocab-next-btn').addEventListener('click', () => { this.nextVocabCard(); });
    get('levelup-continue').addEventListener('click', () => { this.hideLevelUp(); });
    this.domInteractButton.addEventListener('click', () => {
      console.log('[button] interact button clicked');
      this.tryInteract();
    });

    // Backdrop click closes modals
    this.domBackdrop.addEventListener('click', () => {
      this.hideBusiness();
      this.hidePortfolio();
    });

    // Prevent game input while typing in dialogue
    this.domDialogueInput.addEventListener('focus', () => {
      if (this.input.keyboard) this.input.keyboard.enabled = false;
    });
    this.domDialogueInput.addEventListener('blur', () => {
      if (this.input.keyboard) this.input.keyboard.enabled = true;
    });

    // Window-level E key fallback — fires even when Phaser keyboard is disabled,
    // but skips when the active element is any text input.
    window.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key !== 'e' && e.key !== 'E') return;
      const tag = (document.activeElement as HTMLElement)?.tagName.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      this.tryInteract();
    });
  }
}
