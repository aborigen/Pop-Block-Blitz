export type BlockColor = number | null;
export type EntityType = 'pig' | 'drop' | 'curse';

export interface GameEntity {
  id: string;
  type: EntityType;
  colorIndex: number;
  status: 'cursed' | 'human' | 'falling';
  x: number;
  y: number;
}

export const COLORS = [
  '#F471B3', // Red/Pink Ointment
  '#FFD93D', // Yellow/Sun Ointment
  '#4DCCE6', // Blue/Sea Ointment
  '#6BCB77', // Green/Earth Ointment
  '#A29BFE', // Purple/Spirit Ointment
];

export const SHAPES = ['droplet', 'pig', 'star'];

export type DifficultyLevel = 'very_easy' | 'easy' | 'medium' | 'hard' | 'expert' | 'insane';

export interface GameState {
  entities: GameEntity[];
  fallingDrop: GameEntity | null;
  score: number;
  highScore: number;
  gameOver: boolean;
  moves: number;
  unspelledCount: number;
  totalPigs: number;
  difficulty: DifficultyLevel;
  config: {
    width: number;
    height: number;
    numColors: number;
  };
}

export function generateInitialPigs(width: number, height: number, numPigs: number, numColors: number): GameEntity[] {
  const entities: GameEntity[] = [];
  const occupied = new Set<string>();

  for (let i = 0; i < numPigs; i++) {
    let x, y;
    do {
      x = Math.floor(Math.random() * width);
      // Pigs spawn in the lower 70% of the field
      y = Math.floor(Math.random() * (height - 3)) + 3;
    } while (occupied.has(`${x},${y}`));

    occupied.add(`${x},${y}`);
    entities.push({
      id: `pig-${i}-${Date.now()}`,
      type: 'pig',
      colorIndex: Math.floor(Math.random() * numColors),
      status: 'cursed',
      x,
      y
    });
  }
  return entities;
}

export function spawnDrop(width: number, numColors: number): GameEntity {
  return {
    id: `drop-${Date.now()}`,
    type: 'drop',
    colorIndex: Math.floor(Math.random() * numColors),
    status: 'falling',
    x: Math.floor(Math.random() * width),
    y: 0
  };
}

export function calculateMoveScore(isCorrect: boolean): number {
  return isCorrect ? 150 : -50;
}
