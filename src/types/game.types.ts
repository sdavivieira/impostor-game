export interface Player {
  id: number;
  word: string;
  isImpostor: boolean;
  revealed: boolean;
}

export interface GameData {
  theme: string;
  players: Player[];
}

export interface GroqResponse {
  normalWord: string;
  impostorWords: string[];
}