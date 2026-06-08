import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ContentItem } from '../lib/mockData';
import MovieCard from './MovieCard';

interface CarouselProps {
  title: string;
  items: ContentItem[];
}

export default function Carousel({ title, items }: CarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = window.innerWidth > 768 ? window.innerWidth * 0.5 : window.innerWidth * 0.7;
      scrollRef.current.scrollBy({ left: dir === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative group">
      <h2 className="text-xl md:text-2xl font-serif font-medium mb-4 ml-4 md:ml-12 pl-2 border-l-4 border-brand">
        {title}
      </h2>
      
      <div className="relative group">
        <button 
          onClick={() => scroll('left')}
          className="absolute left-2 md:left-4 top-1/2 -translate-y-[60%] z-50 w-10 h-10 bg-black/50 hover:bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-300 hidden md:flex border border-white/10"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        
        <div 
          ref={scrollRef}
          className="flex gap-4 md:gap-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory px-4 md:px-12 pb-4 pt-2"
        >
          {items.length === 0 ? (
            <div className="w-full flex items-center justify-center py-10 text-text-secondary/50 italic text-sm">
              Sem conteúdo disponível
            </div>
          ) : (
            items.map((item, i) => (
              <motion.div 
                key={`${item.id}-${i}`}
                className="snap-start flex-shrink-0 w-[140px] md:w-[220px]"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.05 }}
              >
                <MovieCard item={item} />
              </motion.div>
            ))
          )}
        </div>

        <button 
          onClick={() => scroll('right')}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-[60%] z-50 w-10 h-10 bg-black/50 hover:bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-300 hidden md:flex border border-white/10"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  );
}
