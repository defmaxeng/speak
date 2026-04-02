const XP_PER_LEVEL = [0, 100, 250, 450, 700, 1000, 1400, 1900, 2500, 3200, 4000];
export class PlayerSystem {
    constructor() {
        this.progress = {
            level: 1,
            xp: 0,
            xpToNextLevel: XP_PER_LEVEL[1],
            vocabLearned: [],
            vocabMastered: new Map(),
            sentencesFormed: 0,
            money: 10
        };
    }
    addXP(amount) {
        this.progress.xp += amount;
        if (this.progress.level < 10 && this.progress.xp >= XP_PER_LEVEL[this.progress.level]) {
            this.progress.xp -= XP_PER_LEVEL[this.progress.level];
            this.progress.level++;
            if (this.progress.level >= 10) {
                this.progress.xpToNextLevel = 0;
                this.progress.xp = 0;
            }
            else {
                this.progress.xpToNextLevel = XP_PER_LEVEL[this.progress.level] - XP_PER_LEVEL[this.progress.level - 1];
            }
            return true;
        }
        return false;
    }
    addMoney(amount) {
        this.progress.money += amount;
    }
    spendMoney(amount) {
        if (this.progress.money >= amount) {
            this.progress.money -= amount;
            return true;
        }
        return false;
    }
    learnVocab(word) {
        if (!this.progress.vocabLearned.includes(word)) {
            this.progress.vocabLearned.push(word);
            return true;
        }
        return false;
    }
    useVocabCorrectly(word) {
        const count = (this.progress.vocabMastered.get(word) ?? 0) + 1;
        this.progress.vocabMastered.set(word, count);
        if (!this.progress.vocabLearned.includes(word)) {
            this.progress.vocabLearned.push(word);
        }
    }
    incrementSentences() {
        this.progress.sentencesFormed++;
    }
    getProgress() { return this.progress; }
    getLevel() { return this.progress.level; }
    getMoney() { return this.progress.money; }
    getXP() { return this.progress.xp; }
    getXPToNext() { return this.progress.xpToNextLevel; }
    getXPPercent() {
        if (this.progress.level >= 10)
            return 100;
        const lvl = this.progress.level;
        const xpIntoLevel = this.progress.xp;
        const needed = XP_PER_LEVEL[lvl] - XP_PER_LEVEL[lvl - 1];
        if (needed <= 0)
            return 100;
        return Math.min(100, (xpIntoLevel / needed) * 100);
    }
}
