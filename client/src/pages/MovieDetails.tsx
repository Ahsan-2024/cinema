import { useRoute, useLocation } from "wouter";
import { useMovie } from "@/hooks/use-movies";
import { Loader2, Calendar, Star, Play, Clock, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { format } from "date-fns";

export default function MovieDetails() {
  const [, params] = useRoute("/movie/:id");
  const [, setLocation] = useLocation();
  const movieId = params ? parseInt(params.id) : 0;
  const { data: movie, isLoading } = useMovie(movieId);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!movie) {
    return <div className="text-center py-20">Movie not found</div>;
  }

  const handleBookClick = () => {
    // In a real app, this would open a modal to select cinema/date first
    // For this prototype, we'll assume a default cinema/date selection
    // and route to a booking page. Let's list showtimes on this page instead.
    const showtimeSection = document.getElementById("showtimes");
    showtimeSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Backdrop Hero */}
      <div className="relative h-[60vh] w-full">
        <div className="absolute inset-0">
          <img 
            src={movie.backdropUrl} 
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
          {/* Poster Card */}
          <div className="w-64 md:w-80 flex-shrink-0 mx-auto md:mx-0">
            <div className="rounded-xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10 aspect-[2/3]">
              <img 
                src={movie.posterUrl} 
                alt={movie.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 pt-8 md:pt-32 text-center md:text-left space-y-6">
            <div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-4">
                <Badge variant="outline" className="border-primary/50 text-primary bg-primary/10">
                  {movie.rating}
                </Badge>
                <Badge variant="secondary" className="bg-white/10 hover:bg-white/20">
                  {movie.genre}
                </Badge>
                <div className="flex items-center gap-1 text-yellow-500 text-sm font-medium">
                  <Star className="w-4 h-4 fill-current" />
                  <span>4.8 (2.4k reviews)</span>
                </div>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-2 text-shadow">
                {movie.title}
              </h1>
              
              <div className="flex items-center justify-center md:justify-start gap-4 text-muted-foreground text-sm md:text-base">
                <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>{movie.releaseDate ? format(new Date(movie.releaseDate), "MMMM d, yyyy") : 'TBA'}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>{Math.floor(movie.duration / 60)}h {movie.duration % 60}m</span>
                </div>
              </div>
            </div>

            <p className="text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto md:mx-0">
              {movie.description}
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
              <Button size="lg" className="h-12 px-8 rounded-full shadow-lg shadow-primary/25 hover:shadow-primary/40" onClick={handleBookClick}>
                Get Tickets
              </Button>
              
              {movie.trailerUrl && (
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="lg" className="h-12 gap-2 rounded-full border-white/20 bg-white/5 hover:bg-white/10 backdrop-blur-sm">
                      <Play className="w-4 h-4 fill-current" />
                      Watch Trailer
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl bg-black border-white/10 p-0 overflow-hidden">
                    <iframe 
                      width="100%" 
                      height="500" 
                      src={movie.trailerUrl} 
                      title={`${movie.title} Trailer`}
                      frameBorder="0" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen
                      className="aspect-video w-full"
                    />
                  </DialogContent>
                </Dialog>
              )}

              <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full hover:bg-white/10">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Showtimes Section */}
      <div id="showtimes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <h2 className="text-2xl font-display font-bold mb-6 flex items-center gap-3">
          Select Showtime
          <span className="text-sm font-normal text-muted-foreground font-sans bg-secondary px-3 py-1 rounded-full">Today</span>
        </h2>

        {/* Mock Showtimes List */}
        <div className="bg-card rounded-xl border border-white/5 p-6">
            <h3 className="font-semibold text-lg mb-4">Downtown Cinema IMAX</h3>
            <div className="flex flex-wrap gap-3">
                {[1, 2, 3, 4].map((id) => (
                    <Button 
                        key={id} 
                        variant="outline" 
                        className="h-12 min-w-[100px] border-white/10 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all"
                        onClick={() => setLocation(`/book/${id}`)}
                    >
                        {10 + id * 2}:00 PM
                    </Button>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
