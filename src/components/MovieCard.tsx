import { Link } from 'react-router-dom';
import { ContentItem } from '../lib/mockData';

export default function MovieCard({ item }: { item: ContentItem }) {
  return (
    <Link to={`/title/${item.id}`} className="block group w-full">
      <div className="aspect-[2/3] rounded-xl overflow-hidden mb-3 relative shadow-lg shadow-black/40 bg-white/5 flex items-center justify-center">
        {item.coverImage ? (
          <img 
            src={item.coverImage} 
            alt={item.title} 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        ) : (
          <span className="text-white/20 text-4xl font-bold uppercase tracking-wider">{item.title.charAt(0)}</span>
        )}
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <div className="flex justify-between items-center mb-1">
             <span className="text-xs font-bold text-green-400">{item.matchPercentage}% Match</span>
             <span className="text-[10px] px-1.5 py-0.5 border border-white/40 rounded text-gray-300">{item.rating}</span>
          </div>
          <p className="text-xs text-gray-300 line-clamp-2">{item.synopsis}</p>
        </div>
      </div>
      <h3 className="font-medium text-sm md:text-base truncate group-hover:text-brand transition-colors">
        {item.title}
      </h3>
    </Link>
  );
}
