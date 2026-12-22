"use client"

import { COLORS, type EntityType, type TileStyle } from "@/lib/game-logic"
import { cn } from "@/lib/utils"
import { Droplet, Sparkles, User, HelpCircle } from "lucide-react"

interface EntityProps {
  type: EntityType
  colorIndex: number
  status: 'cursed' | 'human' | 'falling'
  style?: TileStyle
}

export function Entity({ type, colorIndex, status, style = 'popit' }: EntityProps) {
  const color = COLORS[colorIndex % COLORS.length]

  const PigIcon = () => (
    <svg viewBox="0 0 24 24" className="w-full h-full fill-current" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fillOpacity="0.2" />
      <path d="M19,13.5A3.5,3.5 0 0,1 15.5,17H8.5A3.5,3.5 0 0,1 5,13.5C5,11.57 6.57,10 8.5,10H15.5C17.43,10 19,11.57 19,13.5M16.5,13A1.5,1.5 0 0,0 15,11.5A1.5,1.5 0 0,0 13.5,13A1.5,1.5 0 0,0 15,14.5A1.5,1.5 0 0,0 16.5,13M10.5,13A1.5,1.5 0 0,0 9,11.5A1.5,1.5 0 0,0 7.5,13A1.5,1.5 0 0,0 9,14.5A1.5,1.5 0 0,0 10.5,13M12,20A2,2 0 0,0 14,18H10A2,2 0 0,0 12,20Z" />
    </svg>
  );

  return (
    <div
      className={cn(
        "w-full h-full flex items-center justify-center transition-all duration-300 relative group p-[10%]",
        status === 'human' && "animate-bounce",
        status === 'falling' && "animate-pulse drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
      )}
      style={{ color }}
    >
      {/* Background glow for pigs */}
      {type === 'pig' && (
        <div 
          className="absolute inset-0 rounded-full opacity-20 blur-md animate-pulse" 
          style={{ backgroundColor: color }} 
        />
      )}

      <div className={cn(
        "w-full h-full flex items-center justify-center",
        type === 'drop' ? "text-current" : "text-current"
      )}>
        {status === 'human' ? (
          <User className="w-full h-full text-accent animate-in zoom-in duration-500" />
        ) : type === 'drop' ? (
          <Droplet className="w-full h-full fill-current" />
        ) : (
          <div className="relative w-full h-full">
             <PigIcon />
             <Sparkles className="absolute -top-1 -right-1 w-1/2 h-1/2 text-white/50" />
          </div>
        )}
      </div>
      
      {/* Halo for matching */}
      {type === 'pig' && status === 'cursed' && (
        <div className="absolute inset-0 rounded-full border-2 border-current opacity-30 animate-ping" />
      )}
    </div>
  )
}
