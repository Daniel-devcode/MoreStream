import React, { useState, useEffect } from 'react';
import { Search as SearchIcon, X, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MOCK_CONTENT } from '../lib/mockData';
import { motion } from 'motion/react';

export default function Search() {
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('search_history');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('search_history', JSON.stringify(history));
  }, [history]);

  const results = query
    ? MOCK_CONTENT.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) || 
        item.genre.some(g => g.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  const saveToHistory = (term: string) => {
    const trimmed = term.trim();
    if (trimmed) {
      setHistory(prev => {
        const filtered = prev.filter(t => t !== trimmed);
        return [trimmed, ...filtered].slice(0, 10);
      });
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveToHistory(query);
  };

  const removeFromHistory = (term: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setHistory(prev => prev.filter(t => t !== term));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const handleHistoryClick = (term: string) => {
    setQuery(term);
  };

  return (
    <div className="p-6 md:p-12 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <form onSubmit={handleSearchSubmit} className="relative mb-8 md:mb-12">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar filmes, séries..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 md:py-5 pl-12 md:pl-16 pr-6 text-lg md:text-xl text-white focus:outline-none focus:border-brand focus:bg-white/10 transition-all font-serif"
            autoFocus
          />
          <SearchIcon className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5 md:w-6 md:h-6" />
        </form>

        {!query && history.length > 0 && (
          <div className="mb-12 animate-in fade-in duration-500">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-medium">Pesquisas Recentes</h2>
              <button 
                onClick={clearHistory}
                className="text-sm text-text-secondary hover:text-white transition-colors"
                type="button"
              >
                Limpar tudo
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {history.map((term, i) => (
                <div 
                  key={i} 
                  onClick={() => handleHistoryClick(term)}
                  className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-4 py-2 cursor-pointer transition-colors group"
                >
                  <Clock className="w-4 h-4 text-text-secondary" />
                  <span>{term}</span>
                  <button 
                    onClick={(e) => removeFromHistory(term, e)}
                    className="p-1 rounded-full hover:bg-white/10 text-text-secondary hover:text-white transition-colors ml-1"
                    type="button"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {query && (
          <div>
            <h2 className="text-xl font-medium mb-6">Resultados para "{query}"</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {results.length > 0 ? (
                results.map((item, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={item.id}
                  >
                    <Link to={`/title/${item.id}`} onClick={() => saveToHistory(query)} className="block group">
                      <div className="aspect-[2/3] rounded-xl overflow-hidden mb-3 relative">
                        <div className="w-full h-full bg-white/5 flex items-center justify-center">
                        {item.coverImage ? (
                          <img referrerPolicy="no-referrer" src={item.coverImage} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        ) : (
                          <span className="text-white/20 font-bold text-4xl uppercase tracking-widest">{item.title.charAt(0)}</span>
                        )}
                      </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <h4 className="font-semibold truncate">{item.title}</h4>
                      <div className="text-xs text-text-secondary mt-1">{item.year} • {item.type === 'movie' ? 'Filme' : 'Série'}</div>
                    </Link>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-12 text-center text-text-secondary text-lg">
                  Nenhum resultado encontrado. Tente outro termo.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
