import { Link } from 'react-router-dom';
import { Play, Info } from 'lucide-react';
import { MOCK_CONTENT, CATEGORIES } from '../lib/mockData';
import Carousel from '../components/Carousel';
import { useMyList, useContinueWatching } from '../lib/useUserData';

export default function Home() {
  const featured = MOCK_CONTENT[0];
  const popular = MOCK_CONTENT.filter(item => CATEGORIES['Popular'].includes(item.id));
  const movies = MOCK_CONTENT.filter(item => item.type === 'movie');
  const series = MOCK_CONTENT.filter(item => item.type === 'series');

  const { myList } = useMyList();
  const { continueWatching, addToContinueWatching } = useContinueWatching();

  const myUserList = MOCK_CONTENT.filter(item => myList.includes(item.id));
  // Keep order of continue watching based on recent views
  const continueList = continueWatching.map(id => MOCK_CONTENT.find(c => c.id === id)).filter(Boolean) as typeof MOCK_CONTENT;

  return (
    <div className="pb-8">
      {/* Hero Banner */}
      {featured && (
      <div className="relative h-[70vh] md:h-[85vh] w-full">
        <div className="absolute inset-0 bg-black/50">
          {featured.bannerImage && (
            <img 
              referrerPolicy="no-referrer"
              src={featured.bannerImage} 
              alt={featured.title} 
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-bg-base/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-base via-bg-base/40 to-transparent" />
        </div>
        
        <div className="relative h-full flex flex-col justify-end px-6 md:px-12 pb-16 md:pb-24 max-w-4xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2 py-1 text-[10px] md:text-xs font-bold uppercase tracking-wider bg-brand text-white rounded">Original</span>
            <span className="text-text-secondary text-sm">{featured.year}</span>
            <span className="px-1.5 py-0.5 border border-text-secondary rounded text-[10px] md:text-xs text-text-secondary">{featured.rating}</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold mb-4 leading-tight">
            {featured.title}
          </h1>
          
          <p className="text-text-secondary text-base md:text-xl md:w-3/4 mb-8 line-clamp-3 md:line-clamp-none">
            {featured.synopsis}
          </p>
          
          <div className="flex flex-wrap gap-3 md:gap-4">
            <Link 
              to={`/play/${featured.id}`}
              onClick={() => addToContinueWatching(featured.id)}
              className="flex items-center gap-2 bg-white text-black px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold hover:bg-white/90 transition-colors text-sm md:text-base"
            >
              <Play className="fill-black w-4 h-4 md:w-5 md:h-5" /> Assistir agora
            </Link>
            <Link 
              to={`/title/${featured.id}`}
              className="flex items-center gap-2 glass-panel text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold hover:bg-white/10 transition-colors text-sm md:text-base"
            >
              <Info className="w-4 h-4 md:w-5 md:h-5" /> Mais informações
            </Link>
          </div>
        </div>
      </div>
      )}

      {/* Carousels */}
      <div className={`space-y-12 ${featured ? '-mt-10 relative z-10' : 'pt-24'}`}>
        {continueList.length > 0 && (
          <Carousel title="Continuar Assistindo" items={continueList} />
        )}
        {myUserList.length > 0 && (
          <Carousel title="Minha Lista" items={myUserList} />
        )}
        <Carousel title="Em Alta" items={popular} />
        <Carousel title="Lançamentos" items={MOCK_CONTENT.slice().reverse()} />
        <Carousel title="Filmes de Sucesso" items={movies} />
        <Carousel title="Séries para Maratonar" items={series} />
      </div>
    </div>
  );
}
