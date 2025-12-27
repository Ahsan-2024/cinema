import { useMovies } from "@/hooks/use-movies";
import { MovieCard } from "@/components/MovieCard";
import { Loader2 } from "lucide-react";

export default function AllMovies() {
  const { data: movies, isLoading } = useMovies();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="text-4xl font-display font-bold mb-2">All Movies</h1>
          <p className="text-muted-foreground">Browse our complete collection of films</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {movies?.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        {!movies || movies.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No movies available</p>
          </div>
        )}
      </div>
    </div>
  );
}
