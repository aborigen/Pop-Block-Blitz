"use client"

import { useState, useEffect, useCallback, useRef, useMemo } from "react"
import { 
  generateInitialPigs,
  spawnDrop,
  calculateMoveScore,
  type GameEntity,
  type GameState,
  type DifficultyLevel,
  COLORS
} from "@/lib/game-logic"
import { Entity } from "./Entity"
import { GameStats } from "./GameStats"
import { SettingsModal } from "./SettingsModal"
import { Button } from "@/components/ui/button"
import { 
  RefreshCw, 
  PlayCircle, 
  Sparkles, 
  Save, 
  ChevronLeft,
  ChevronRight
} from "lucide-react"
import { useTranslation } from "@/lib/i18n/context"
import { soundManager } from "@/lib/sound-effects"
import { LeaderboardModal } from "./LeaderboardModal"
import { GameOverParticles } from "./GameOverParticles"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

const SWIPE_THRESHOLD = 30;
const FALL_INTERVALS: Record<DifficultyLevel, number> = {
  very_easy: 1200,
  easy: 1000,
  medium: 800,
  hard: 600,
  expert: 400,
  insane: 250
};

export function GameController() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [mounted, setMounted] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  const [state, setState] = useState<GameState>({
    entities: [],
    fallingDrop: null,
    score: 0,
    highScore: 0,
    gameOver: false,
    moves: 0,
    unspelledCount: 0,
    totalPigs: 0,
    difficulty: 'very_easy',
    config: { width: 7, height: 8, numColors: 3 }
  });

  const interactionStartRef = useRef<{ x: number, y: number } | null>(null);
  const fallTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setMounted(true);
    const savedHighScore = localStorage.getItem('circe-high-score');
    if (savedHighScore) {
      setState(prev => ({ ...prev, highScore: parseInt(savedHighScore, 10) }));
    }
    startNewGame();
  }, []);

  const startNewGame = useCallback((level: DifficultyLevel = 'very_easy') => {
    const numPigs = 5 + (DIFFICULTY_ORDER.indexOf(level) * 2);
    const initialPigs = generateInitialPigs(7, 8, numPigs, 3 + Math.floor(DIFFICULTY_ORDER.indexOf(level)/2));
    
    setState(prev => ({
      ...prev,
      entities: initialPigs,
      fallingDrop: spawnDrop(7, 3 + Math.floor(DIFFICULTY_ORDER.indexOf(level)/2)),
      score: 0,
      gameOver: false,
      moves: 0,
      unspelledCount: 0,
      totalPigs: numPigs,
      difficulty: level
    }));
  }, []);

  const handleCollision = (drop: GameEntity, entities: GameEntity[]) => {
    const targetPig = entities.find(e => e.x === drop.x && e.y === drop.y && e.type === 'pig' && e.status === 'cursed');
    
    if (targetPig) {
      const isCorrect = targetPig.colorIndex === drop.colorIndex;
      const points = calculateMoveScore(isCorrect);
      
      if (isCorrect) {
        soundManager.playPop(10);
        targetPig.status = 'human';
        const newUnspelled = state.unspelledCount + 1;
        const isWin = newUnspelled === state.totalPigs;
        
        setState(prev => ({
          ...prev,
          score: prev.score + points,
          unspelledCount: newUnspelled,
          gameOver: isWin,
          fallingDrop: isWin ? null : spawnDrop(7, 3 + Math.floor(DIFFICULTY_ORDER.indexOf(prev.difficulty)/2))
        }));
      } else {
        soundManager.playClick();
        setState(prev => ({
          ...prev,
          score: Math.max(0, prev.score + points),
          fallingDrop: spawnDrop(7, 3 + Math.floor(DIFFICULTY_ORDER.indexOf(prev.difficulty)/2))
        }));
      }
      return true;
    }
    return false;
  };

  useEffect(() => {
    if (!state.fallingDrop || state.gameOver) return;

    const interval = FALL_INTERVALS[state.difficulty];
    fallTimerRef.current = setInterval(() => {
      setState(prev => {
        if (!prev.fallingDrop) return prev;
        
        const nextY = prev.fallingDrop.y + 1;
        const hitBottom = nextY >= prev.config.height;
        
        // Check collision at next position
        const dummyDrop = { ...prev.fallingDrop, y: nextY };
        const collided = handleCollision(dummyDrop, prev.entities);

        if (collided) return prev; // State handled in handleCollision

        if (hitBottom) {
           return {
             ...prev,
             fallingDrop: spawnDrop(prev.config.width, 3 + Math.floor(DIFFICULTY_ORDER.indexOf(prev.difficulty)/2)),
             moves: prev.moves + 1
           };
        }

        return {
          ...prev,
          fallingDrop: { ...prev.fallingDrop, y: nextY }
        };
      });
    }, interval);

    return () => {
      if (fallTimerRef.current) clearInterval(fallTimerRef.current);
    };
  }, [state.fallingDrop, state.gameOver, state.difficulty]);

  const moveDrop = (dir: number) => {
    if (state.gameOver || !state.fallingDrop) return;
    setState(prev => {
      if (!prev.fallingDrop) return prev;
      const nextX = Math.max(0, Math.min(prev.config.width - 1, prev.fallingDrop.x + dir));
      return {
        ...prev,
        fallingDrop: { ...prev.fallingDrop, x: nextX }
      };
    });
  };

  const handleInteractionStart = (x: number, y: number) => {
    interactionStartRef.current = { x, y };
  };

  const handleInteractionEnd = (x: number, y: number) => {
    if (!interactionStartRef.current || state.gameOver) return;
    const deltaX = x - interactionStartRef.current.x;
    if (Math.abs(deltaX) > SWIPE_THRESHOLD) {
      moveDrop(deltaX > 0 ? 1 : -1);
    }
    interactionStartRef.current = null;
  };

  if (!mounted) return null;

  return (
    <div className="flex flex-col landscape:flex-row w-full h-full p-1 md:p-4 gap-1 md:gap-4 overflow-hidden items-stretch justify-center relative z-10">
      <div className="flex flex-col shrink-0 w-full landscape:w-[200px] lg:landscape:w-[240px] gap-1 md:gap-4 z-20">
        <div className="flex items-center justify-between px-1 landscape:px-0">
          <div className="flex items-center gap-2">
            <LeaderboardModal />
            <SettingsModal 
              currentStyle="popit" 
              onStyleChange={() => {}} 
              soundEnabled={soundEnabled}
              onSoundToggle={setSoundEnabled}
            />
          </div>
          <div className="flex items-center gap-1">
             <Button variant="ghost" size="icon" onClick={() => startNewGame()} className="text-destructive rounded-full">
                <RefreshCw className="w-5 h-5" />
             </Button>
          </div>
        </div>

        <GameStats 
          score={state.score} 
          highScore={state.highScore} 
          moves={state.moves} 
          difficulty={state.difficulty}
          blockCounts={{}} // Refactor if needed
        />
        
        <div className="mt-auto hidden landscape:block p-4 bg-primary/5 border border-primary/20 rounded-xl text-[10px] text-primary font-bold">
           <Sparkles className="w-4 h-4 mb-2" />
           {t.instruction}
        </div>
      </div>

      <div className="flex-grow flex items-center justify-center relative min-h-0 w-full h-full p-1 md:p-2 overflow-hidden">
        <div 
          onTouchStart={(e) => handleInteractionStart(e.touches[0].clientX, e.touches[0].clientY)}
          onTouchEnd={(e) => handleInteractionEnd(e.changedTouches[0].clientX, e.changedTouches[0].clientY)}
          onMouseDown={(e) => handleInteractionStart(e.clientX, e.clientY)}
          onMouseUp={(e) => handleInteractionEnd(e.clientX, e.clientY)}
          className="grid gap-0.5 p-1 md:p-2 rounded-2xl bg-black/40 shadow-2xl border border-white/10 backdrop-blur-xl relative overflow-hidden touch-none"
          style={{ 
            gridTemplateColumns: `repeat(${state.config.width}, 1fr)`,
            gridTemplateRows: `repeat(${state.config.height}, 1fr)`,
            aspectRatio: `${state.config.width} / ${state.config.height}`,
            width: '100%',
            height: '100%',
            maxWidth: `${(state.config.width / state.config.height) * 100}vh`,
            margin: 'auto'
          }}
        >
          {/* Background Grid */}
          {Array.from({ length: state.config.width * state.config.height }).map((_, i) => (
            <div key={`bg-${i}`} className="border-[0.5px] border-white/5 rounded-sm" />
          ))}

          {/* Static Entities (Pigs) */}
          {state.entities.map((entity) => (
            <div 
              key={entity.id}
              className="absolute"
              style={{
                width: `${100 / state.config.width}%`,
                height: `${100 / state.config.height}%`,
                left: `${(entity.x / state.config.width) * 100}%`,
                top: `${(entity.y / state.config.height) * 100}%`,
              }}
            >
              <Entity type={entity.type} colorIndex={entity.colorIndex} status={entity.status} />
            </div>
          ))}

          {/* Falling Drop */}
          {state.fallingDrop && (
            <div 
              className="absolute transition-all duration-200"
              style={{
                width: `${100 / state.config.width}%`,
                height: `${100 / state.config.height}%`,
                left: `${(state.fallingDrop.x / state.config.width) * 100}%`,
                top: `${(state.fallingDrop.y / state.config.height) * 100}%`,
              }}
            >
              <Entity type="drop" colorIndex={state.fallingDrop.colorIndex} status="falling" />
            </div>
          )}

          {state.gameOver && (
            <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-background/95 backdrop-blur-2xl rounded-2xl p-8 text-center animate-in fade-in zoom-in duration-500">
              <GameOverParticles />
              <div className="bg-accent/20 text-accent p-4 rounded-full mb-6">
                <Sparkles className="w-12 h-12" />
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-foreground mb-4 font-headline uppercase tracking-tighter">
                {t.perfectClear}
              </h2>
              <p className="text-2xl text-muted-foreground mb-8">
                {t.finalScore}: <span className="text-primary">{state.score}</span>
              </p>
              <Button size="lg" onClick={() => startNewGame(state.difficulty)} className="rounded-full px-12 h-16 text-2xl font-black shadow-2xl">
                {t.playAgain}
              </Button>
            </div>
          )}
        </div>
      </div>
      
      {/* Mobile Controls */}
      <div className="flex landscape:hidden justify-center gap-8 py-4 z-20">
         <Button variant="secondary" size="lg" onClick={() => moveDrop(-1)} className="w-16 h-16 rounded-full">
            <ChevronLeft className="w-8 h-8" />
         </Button>
         <Button variant="secondary" size="lg" onClick={() => moveDrop(1)} className="w-16 h-16 rounded-full">
            <ChevronRight className="w-8 h-8" />
         </Button>
      </div>
    </div>
  );
}

const DIFFICULTY_ORDER: DifficultyLevel[] = ['very_easy', 'easy', 'medium', 'hard', 'expert', 'insane'];
