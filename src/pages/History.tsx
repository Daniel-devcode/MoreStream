import { ArrowLeft, Clock } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { MOCK_CONTENT } from '../lib/mockData';

export default function History() {
  const navigate = useNavigate();
  // Attempting to show history from mock data, if empty it shows empty state
  const history = MOCK_CONTENT.slice(0, 5); 

  return (
    <div className="p-6 md:p-12 max-w-4xl mx-auto min-h-screen">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-text-secondary hover:text-white transition-colors mb-8"
      >
        <ArrowLeft className="w-5 h-5" />
        Voltar
      </button>

      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-serif font-bold flex items-center gap-3">
          <Clock className="w-8 h-8 text-brand" />
          Histórico de Visualização
        </h1>
        <button className="text-sm text-text-secondary hover:text-white">
          Limpar histórico
        </button>
      </div>

      {history.length > 0 ? (
        <div className="space-y-4">
          {history.map(item => (
            <Link to={`/title/${item.id}`} key={item.id} className="flex gap-4 p-4 glass-panel rounded-xl hover:bg-white/5 transition-colors group">
              <div className="w-32 aspect-video rounded-lg overflow-hidden relative shrink-0">
                <div className="w-full h-full bg-white/5 flex items-center justify-center">
                  {(item.bannerImage || item.coverImage) ? (
                    <img referrerPolicy="no-referrer" src={item.bannerImage || item.coverImage} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <span className="text-white/20 font-bold text-2xl uppercase">{item.title.charAt(0)}</span>
                  )}
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="font-medium text-lg mb-1 group-hover:text-brand transition-colors">{item.title}</h3>
                <p className="text-sm text-text-secondary">Vista hoje</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-text-secondary">
          <p className="text-xl">Seu histórico está vazio.</p>
          <p className="mt-2">Assista a alguns filmes e séries para vê-los aqui.</p>
        </div>
      )}
    </div>
  );
}
