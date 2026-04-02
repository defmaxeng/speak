import type { NPCData, NPCConversationExchange } from '../types';
import { NPCS } from '../data/german';

export class DialogueSystem {
  private npcExchangeIndex: Map<string, number> = new Map();

  getNPCData(): NPCData[] { return NPCS; }

  getNPC(id: string): NPCData | undefined {
    return NPCS.find(n => n.id === id);
  }

  getCurrentExchange(npcId: string, playerLevel: number): NPCConversationExchange | null {
    const npc = this.getNPC(npcId);
    if (!npc) return null;

    const available = npc.exchanges.filter(e => e.minLevel <= playerLevel);
    if (available.length === 0) return null;

    const idx = this.npcExchangeIndex.get(npcId) ?? 0;
    return available[idx % available.length];
  }

  advanceExchange(npcId: string, playerLevel: number): void {
    const npc = this.getNPC(npcId);
    if (!npc) return;
    const available = npc.exchanges.filter(e => e.minLevel <= playerLevel);
    if (available.length === 0) return;
    const idx = (this.npcExchangeIndex.get(npcId) ?? 0) + 1;
    this.npcExchangeIndex.set(npcId, idx % available.length);
  }

  getBubbleSentence(npcId: string, playerLevel: number): { german: string; english: string } {
    const exchange = this.getCurrentExchange(npcId, playerLevel);
    if (!exchange) {
      return { german: 'Hallo!', english: 'Hello!' };
    }
    return { german: exchange.npcSays, english: exchange.npcSaysTranslation };
  }
}
