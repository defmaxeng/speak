import { BUSINESSES } from '../data/german';
export class BusinessSystem {
    constructor() {
        this.businesses = BUSINESSES.map(b => ({ ...b }));
    }
    getBusinesses() { return this.businesses; }
    getBusiness(id) {
        return this.businesses.find(b => b.id === id);
    }
    canBuy(id, money, playerLevel) {
        const b = this.getBusiness(id);
        if (!b)
            return { canBuy: false, reason: 'Business not found' };
        if (b.owned)
            return { canBuy: false, reason: 'Already owned' };
        if (playerLevel < b.requiredLevel)
            return { canBuy: false, reason: `Requires Level ${b.requiredLevel}` };
        if (money < b.cost)
            return { canBuy: false, reason: `Need €${b.cost} (you have €${money.toFixed(0)})` };
        return { canBuy: true, reason: '' };
    }
    buy(id) {
        const b = this.getBusiness(id);
        if (b && !b.owned) {
            b.owned = true;
            return true;
        }
        return false;
    }
    getOwnedBusinesses() {
        return this.businesses.filter(b => b.owned);
    }
    getTotalIncomePerMinute() {
        return this.getOwnedBusinesses().reduce((sum, b) => sum + b.incomePerMinute, 0);
    }
    collectIncome() {
        return this.getTotalIncomePerMinute() / 6;
    }
}
