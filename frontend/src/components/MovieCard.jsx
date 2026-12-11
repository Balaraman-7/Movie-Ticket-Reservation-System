import { Link } from 'react-router-dom';
import { Clock, Star } from 'lucide-react';
import { formatDate, formatDuration } from '../utils/formatters';

export default function MovieCard({ movie }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden flex flex-col hover:border-zinc-700 transition-colors">
      <div className="aspect-[2/3] bg-zinc-800 overflow-hidden">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-base text-white line-clamp-1">
              {movie.title}
            </h3>
            <span className="flex items-center gap-1 text-xs text-amber-400 shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              {movie.rating > 0 ? movie.rating : 'NR'}
            </span>
          </div>

          <p className="text-xs text-zinc-400">
            {movie.genre} &bull; {movie.language}
          </p>

          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {formatDuration(movie.duration)}
            </span>
            <span>{formatDate(movie.releaseDate)}</span>
          </div>
        </div>

        <Link
          to={`/movies/${movie._id}`}
          className="block w-full text-center py-2 rounded bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

