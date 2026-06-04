import { motion } from 'motion/react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ className = '', size = 'md' }: LogoProps) {
  const iconSizes = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
  };

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div className="flex items-center gap-3">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`${iconSizes[size]} relative flex items-center justify-center drop-shadow-[0_0_15px_rgba(225,29,72,0.5)]`}
        >
          {/* Stylized 'S' with Play theme */}
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
              <linearGradient id="topG" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff0022" />
                <stop offset="60%" stopColor="#a30015" />
                <stop offset="100%" stopColor="#4d000a" />
              </linearGradient>
              <linearGradient id="botG" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#ff0022" />
                <stop offset="60%" stopColor="#a30015" />
                <stop offset="100%" stopColor="#4d000a" />
              </linearGradient>
            </defs>
            <path d="M 85 15 L 45 15 C 20 15 10 30 10 50 C 10 65 18 72 32 75 C 22 62 25 45 42 38 L 65 38 Z" fill="url(#topG)" />
            <path d="M 15 85 L 55 85 C 80 85 90 70 90 50 C 90 35 82 28 68 25 C 78 38 75 55 58 62 L 35 62 Z" fill="url(#botG)" />
          </svg>
        </motion.div>
        
        {size !== 'sm' && (
          <div className="flex flex-col items-start leading-none">
            <div className={`font-sans font-bold tracking-tight ${size === 'lg' ? 'text-4xl' : 'text-2xl'}`}>
              <span className="text-white">More</span>
              <span className="text-brand">Stream</span>
            </div>
            {size === 'lg' && (
              <span className="text-[8px] md:text-[10px] text-text-secondary tracking-[0.3em] font-bold mt-2 uppercase">
                FILMES. SÉRIES. SEM LIMITES.
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

