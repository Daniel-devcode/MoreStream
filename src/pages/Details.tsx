import { useParams, Link, useNavigate } from 'react-router-dom';
import { Play, Plus, ArrowLeft, Star, Check } from 'lucide-react';
import { MOCK_CONTENT } from '../lib/mockData';
import { motion } from 'motion/react';
import { useMyList, useUserRatings, useContinueWatching } from '../lib/useUserData';

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = MOCK_CONTENT.find(c => c.id === id);
  const { toggleItem, isInList } = useMyList();
  const { ratings, rateItem } = useUserRatings();
  const { addToContinueWatching } = useContinueWatching();

  if (!item || !id) return <div className="p-10 text-center">Não encontrado</div>;

  const inMyList = isInList(id);
  const userRating = ratings[id] || 0;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pb-20"
    >
      <button 
        onClick={() => navigate(-1)}
        className="fixed top-6 left-6 z-50 p-3 rounded-full glass-panel hover:bg-white/10 transition-colors md:hidden"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      {/* Hero Section */}
      <div className="relative h-[60vh] md:h-[70vh] w-full bg-black/50">
        <div className="absolute inset-0">
          {item.bannerImage && (
            <img 
              referrerPolicy="no-referrer"
              src={item.bannerImage} 
              alt={item.title} 
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-bg-base/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-base/90 via-bg-base/40 to-transparent" />
        </div>
        
        <div className="relative h-full flex flex-col justify-end px-6 md:px-16 pb-12 max-w-5xl">
          <h1 className="text-3xl sm:text-4xl md:text-7xl font-serif font-bold mb-6 leading-tight">
            {item.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-3 md:gap-4 text-xs md:text-sm font-medium mb-8">
            <span className="text-green-400 font-bold">{item.matchPercentage}% Relevante</span>
            <span className="text-text-secondary">{item.year}</span>
            <span className="px-2 py-0.5 border border-white/20 rounded text-text-secondary">{item.rating}</span>
            <span className="text-text-secondary">{item.duration}</span>
            {item.seasons && <span className="text-text-secondary">{item.seasons} Temporadas</span>}
          </div>
          
          <div className="flex flex-wrap gap-3 md:gap-4">
            <Link 
              to={`/play/${item.id}`}
              onClick={() => addToContinueWatching(id)}
              className="px-6 md:px-8 py-3 md:py-3.5 bg-brand text-white rounded-full font-semibold flex items-center gap-2 hover:bg-brand/90 transition-all active:scale-95 text-sm md:text-base"
            >
              <Play className="w-5 h-5 fill-current" /> Assistir agora
            </Link>
            <button 
              onClick={() => toggleItem(id)}
              className={`px-6 md:px-8 py-3 md:py-3.5 glass-panel text-white rounded-full font-semibold flex items-center gap-2 hover:bg-white/10 transition-all active:scale-95 text-sm md:text-base ${inMyList ? 'bg-white/20' : ''}`}
            >
              {inMyList ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />} 
              {inMyList ? 'Na minha lista' : 'Minha lista'}
            </button>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-6 md:px-16 max-w-5xl -mt-4 relative z-10 grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-8">
          <div>
            <h3 className="text-text-secondary text-sm uppercase tracking-wider mb-3">Sinopse</h3>
            <p className="text-lg leading-relaxed text-gray-200">
              {item.synopsis}
            </p>
          </div>

          {item.type === 'series' && (
            <div className="pt-8 border-t border-white/10">
              <h3 className="text-xl md:text-2xl font-serif mb-6">Episódios</h3>
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex flex-col sm:flex-row gap-4 p-4 rounded-2xl glass-panel hover:bg-white/5 cursor-pointer transition-colors group">
                    <div className="w-full sm:w-40 aspect-video bg-white/5 rounded-lg relative overflow-hidden flex-shrink-0 flex items-center justify-center">
                      {item.coverImage ? (
                        <img referrerPolicy="no-referrer" src={item.coverImage} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                      ) : (
                        <span className="text-white/20 font-bold uppercase">{item.title.charAt(0)}</span>
                      )}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Play className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                    <div className="flex-1 py-1">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold">Episódio {i + 1}</h4>
                        <span className="text-xs text-text-secondary">{Math.floor(Math.random() * 20 + 40)}m</span>
                      </div>
                      <p className="text-sm text-text-secondary line-clamp-2 md:line-clamp-3">O plot fica mais intenso à medida que novos personagens são apresentados à história.</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-text-secondary text-sm uppercase tracking-wider mb-2">Gênero</h3>
            <div className="flex flex-wrap gap-2">
              {item.genre.map(g => (
                <span key={g} className="px-3 py-1 rounded-full bg-white/5 text-sm text-gray-300">
                  {g}
                </span>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-text-secondary text-sm uppercase tracking-wider mb-2">Sua Avaliação</h3>
            <div className="flex items-center gap-1 text-yellow-500">
              {[1, 2, 3, 4, 5].map((star) => (
                <button 
                  key={star} 
                  onClick={() => rateItem(id, star)}
                  className="hover:scale-110 transition-transform focus:outline-none"
                >
                  <Star 
                    className={`w-6 h-6 ${star <= userRating ? 'fill-current' : 'opacity-30'}`} 
                  />
                </button>
              ))}
            </div>
            {userRating > 0 && (
              <p className="text-xs text-text-secondary mt-2">Você avaliou com {userRating} estrela{userRating !== 1 ? 's' : ''}</p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
