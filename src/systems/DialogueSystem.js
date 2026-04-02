import { NPCS } from '../data/german';
export class DialogueSystem {
    constructor() {
        this.npcExchangeIndex = new Map();
    }
    getNPCData() { return NPCS; }
    getNPC(id) {
        return NPCS.find(n => n.id === id);
    }
    getCurrentExchange(npcId, playerLevel) {
        const npc = this.getNPC(npcId);
        if (!npc)
            return null;
        const available = npc.exchanges.filter(e => e.minLevel <= playerLevel);
        if (available.length === 0)
            return null;
        const idx = this.npcExchangeIndex.get(npcId) ?? 0;
        return available[idx % available.length];
    }
    advanceExchange(npcId, playerLevel) {
        const npc = this.getNPC(npcId);
        if (!npc)
            return;
        const available = npc.exchanges.filter(e => e.minLevel <= playerLevel);
        if (available.length === 0)
            return;
        const idx = (this.npcExchangeIndex.get(npcId) ?? 0) + 1;
        this.npcExchangeIndex.set(npcId, idx % available.length);
    }
    getBubbleSentence(npcId, playerLevel) {
        const exchange = this.getCurrentExchange(npcId, playerLevel);
        if (!exchange) {
            return { german: 'Hallo!', english: 'Hello!' };
        }
        return { german: exchange.npcSays, english: exchange.npcSaysTranslation };
    }
}
