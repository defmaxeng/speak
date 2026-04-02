import Phaser from 'phaser';
export class BootScene extends Phaser.Scene {
    constructor() { super('BootScene'); }
    create() {
        const { width, height } = this.scale;
        this.add.rectangle(width / 2, height / 2, width, height, 0x1a1a2e);
        this.add.text(width / 2, height / 2 - 40, 'SPRECHEN', {
            fontSize: '48px',
            color: '#4a9eff',
            fontStyle: 'bold',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        this.add.text(width / 2, height / 2 + 10, 'Open World German Learning', {
            fontSize: '18px',
            color: '#aaaaaa',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        const loadingText = this.add.text(width / 2, height / 2 + 70, 'Loading...', {
            fontSize: '14px',
            color: '#666666',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        this.tweens.add({
            targets: loadingText,
            alpha: 0,
            duration: 500,
            yoyo: true,
            repeat: 2,
            onComplete: () => this.scene.start('WorldScene')
        });
    }
}
