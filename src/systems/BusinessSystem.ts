import type { Business } from '../types';
import { BUSINESSES } from '../data/german';

export class BusinessSystem {
  private businesses: Business[];

  constructor() {
    this.businesses = BUSINESSES.map(b => ({ ...b }));
  }

  getBusinesses(): Business[] { return this.businesses; }

  getBusiness(id: string): Business | undefined {
    return this.businesses.find(b => b.id === id);
  }

  canBuy(id: string, money: number, playerLevel: number): { canBuy: boolean; reason: string } {
    const b = this.getBusiness(id);
    if (!b) return { canBuy: false, reason: 'Business not found' };
    if (b.owned) return { canBuy: false, reason: 'Already owned' };
    if (playerLevel < b.requiredLevel) return { canBuy: false, reason: `Requires Level ${b.requiredLevel}` };
    if (money < b.cost) return { canBuy: false, reason: `Need €${b.cost} (you have €${money.toFixed(0)})` };
    return { canBuy: true, reason: '' };
  }

  buy(id: string): boolean {
    const b = this.getBusiness(id);
    if (b && !b.owned) {
      b.owned = true;
      return true;
    }
    return false;
  }

  getOwnedBusinesses(): Business[] {
    return this.businesses.filter(b => b.owned);
  }

  getTotalIncomePerMinute(): number {
    return this.getOwnedBusinesses().reduce((sum, b) => sum + b.incomePerMinute, 0);
  }

  collectIncome(): number {
    return this.getTotalIncomePerMinute() / 6;
  }
}
