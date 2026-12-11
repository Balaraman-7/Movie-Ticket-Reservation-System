import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Star, Clock, ArrowRight } from 'lucide-react';
import { movieService } from '../services/movieService';
import MovieCard from '../components/MovieCard';
import Loader from '../components/Loader';
import { formatDuration } from '../utils/formatters';

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await movieService.getAll();
        setMovies(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load movies.');
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(`/movies?search=${encodeURIComponent(searchTerm.trim())}`);
  };

  if (loading) return <Loader text="Loading movies..." />;

  const featuredMovie =
    movies.find((m) => m.isFeatured) ||
    movies.find((m) => m.status === 'now_showing') ||
    movies[0];

  const nowShowing = movies.filter((m) => m.status === 'now_showing');
  const upcoming = movies.filter((m) => m.status === 'upcoming');

  return (
    <div className="space-y-12">
      {/* Search Bar */}
      <form onSubmit={handleSearchSubmit} className="flex gap-2 max-w-xl mx-auto">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search movies by title, genre, or language..."
            className="w-full pl-9 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-600"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded transition-colors cursor-pointer"
        >
          Search
        </button>
      </form>

      {error && (
        <div className="p-4 bg-red-950/50 border border-red-800 rounded text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Featured Movie Section */}
      {featuredMovie && (
        <section className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden grid md:grid-cols-3">
          <div className="md:col-span-1 bg-zinc-800 max-h-96 md:max-h-none">
            <img
              src={featuredMovie.posterUrl}
              alt={featuredMovie.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-2 p-6 md:p-8 flex flex-col justify-center space-y-4">
            <span className="inline-block w-fit px-2.5 py-1 text-xs font-semibold uppercase tracking-wide bg-red-600 text-white rounded">
              Featured Movie
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-white">
              {featuredMovie.title}
            </h1>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {featuredMovie.description}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
              <span>{featuredMovie.genre}</span>
              <span>&bull;</span>
              <span>{featuredMovie.language}</span>
              <span>&bull;</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {formatDuration(featuredMovie.duration)}
              </span>
              {featuredMovie.rating > 0 && (
                <>
                  <span>&bull;</span>
                  <span className="flex items-center gap-1 text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {featuredMovie.rating}/10
                  </span>
                </>
              )}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to={`/movies/${featuredMovie._id}`}
                className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded transition-colors"
              >
                Book Tickets
              </Link>
              <Link
                to="/movies"
                className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm font-medium rounded transition-colors"
              >
                Browse All Movies
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Currently Showing */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Now Showing</h2>
          <Link
            to="/movies?status=now_showing"
            className="flex items-center gap-1 text-sm text-red-500 hover:text-red-400"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {nowShowing.length === 0 ? (
          <p className="text-sm text-zinc-400">No movies currently showing.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {nowShowing.slice(0, 4).map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        )}
      </section>

      {/* Upcoming Movies */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Upcoming Movies</h2>
          <Link
            to="/movies?status=upcoming"
            className="flex items-center gap-1 text-sm text-red-500 hover:text-red-400"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {upcoming.length === 0 ? (
          <p className="text-sm text-zinc-400">No upcoming movies announced yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {upcoming.slice(0, 4).map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

