export interface VocabEntry {
  word: string;
  translation: string;
  pronunciation: string;
  level: number;
  category: string;
}

export interface SentenceTemplate {
  template: string;
  translation: string;
  level: number;
}

export interface LanguageConfig {
  code: string;
  name: string;
  nativeName: string;
  vocab: VocabEntry[];
  sentenceTemplates: SentenceTemplate[];
}

export interface PlayerProgress {
  level: number;
  xp: number;
  xpToNextLevel: number;
  vocabLearned: string[];
  vocabMastered: Map<string, number>;
  sentencesFormed: number;
  money: number;
}

export interface Business {
  id: string;
  name: string;
  nameTranslation: string;
  cost: number;
  incomePerMinute: number;
  requiredLevel: number;
  owned: boolean;
  worldX: number;
  worldY: number;
  width: number;
  height: number;
  color: number;
}

export interface NPCConversationExchange {
  npcSays: string;
  npcSaysTranslation: string;
  expectedResponses: string[];
  keyWords: string[];
  hint: string;
  xpReward: number;
  moneyReward: number;
  minLevel: number;
}

export interface NPCData {
  id: string;
  name: string;
  role: string;
  worldX: number;
  worldY: number;
  color: number;
  area: string;
  minLevel: number;
  exchanges: NPCConversationExchange[];
}

export interface WorldLabel {
  worldX: number;
  worldY: number;
  width: number;
  height: number;
  color: number;
  germanLabel: string;
  translation: string;
  pronunciation: string;
}

export interface AreaConfig {
  id: string;
  germanName: string;
  englishName: string;
  xStart: number;
  xEnd: number;
  bgColor: number;
  minLevel: number;
  introVocab: string[];
}

export interface JoystickState {
  active: boolean;
  dx: number;
  dy: number;
}
