import type { LanguageConfig, VocabEntry } from '../types';

export class LanguageSystem {
  private config: LanguageConfig;

  constructor(config: LanguageConfig) {
    this.config = config;
  }

  getVocabForLevel(maxLevel: number): VocabEntry[] {
    return this.config.vocab.filter(v => v.level <= maxLevel);
  }

  getVocabByWords(words: string[]): VocabEntry[] {
    return this.config.vocab.filter(v => words.includes(v.word));
  }

  getVocabByLevel(level: number): VocabEntry[] {
    return this.config.vocab.filter(v => v.level === level);
  }

  levenshtein(a: string, b: string): number {
    const m = a.length, n = b.length;
    const dp: number[][] = Array.from({ length: m + 1 }, (_, i) =>
      Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
    );
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
    return dp[m][n];
  }

  evaluate(
    input: string,
    expectedResponses: string[],
    keyWords: string[]
  ): {
    result: 'correct' | 'partial' | 'wrong';
    feedback: string;
    correctAnswer: string;
  } {
    const normalInput = input.toLowerCase().trim();

    if (!normalInput) {
      return { result: 'wrong', feedback: 'Please type something!', correctAnswer: expectedResponses[0] };
    }

    // Check exact or near-exact match against each expected response
    for (const expected of expectedResponses) {
      const dist = this.levenshtein(normalInput, expected.toLowerCase());
      const threshold = Math.floor(expected.length * 0.2);
      if (dist <= threshold) {
        return { result: 'correct', feedback: 'Ausgezeichnet! (Excellent!)', correctAnswer: expected };
      }
    }

    // Check keyword coverage
    const inputWords = normalInput.split(/\s+/);
    const matchedKeyWords = keyWords.filter(kw =>
      inputWords.some(iw => this.levenshtein(iw, kw.toLowerCase()) <= 1)
    );

    if (matchedKeyWords.length >= Math.ceil(keyWords.length / 2)) {
      return {
        result: 'partial',
        feedback: `Fast richtig! (Almost!) Try: "${expectedResponses[0]}"`,
        correctAnswer: expectedResponses[0]
      };
    }

    return {
      result: 'wrong',
      feedback: `Falsch. (Wrong.) The answer is: "${expectedResponses[0]}"`,
      correctAnswer: expectedResponses[0]
    };
  }

  getConfig(): LanguageConfig { return this.config; }
}
