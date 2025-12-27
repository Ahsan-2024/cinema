import { useMovies } from "@/hooks/use-movies";
import { MovieCard } from "@/components/MovieCard";
import { Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Home() {
  const { data: movies, isLoading } = useMovies();
  const [, setLocation] = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  const nowShowing = movies?.filter(m => m.status === "now_showing").slice(0, 4) || [];
  const comingSoon = movies?.filter(m => m.status === "coming_soon").slice(0, 4) || [];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Hero Section */}
      <div className="relative h-[80vh] w-full overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-background">
            {/* Unsplash image: Cinematic abstract background */}
            <img 
                src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop" 
                alt="Cinema Background"
                className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
        </div>

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
            <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-bottom-10 duration-700">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/20 text-primary text-sm font-medium backdrop-blur-sm">
                    <span>New Release</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.1]">
                    Experience the <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">Magic of Cinema</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
                    Book tickets for the latest blockbusters in immersive IMAX and Dolby Atmos theaters near you.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                    <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-all">
                        Book Now
                    </Button>
                    <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-white/20 hover:bg-white/10 backdrop-blur-sm">
                        View Showtimes
                    </Button>
                </div>
            </div>
        </div>
      </div>

      {/* Now Showing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-display font-bold mb-2">Now Showing</h2>
            <p className="text-muted-foreground">Watch the latest movies in theaters</p>
          </div>
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/movies")}
            className="hidden sm:flex items-center gap-2 text-primary hover:text-primary hover:bg-primary/10"
            data-testid="button-view-all-now-showing"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {nowShowing.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="bg-secondary/20 py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
            <div>
                <h2 className="text-3xl font-display font-bold mb-2">Coming Soon</h2>
                <p className="text-muted-foreground">Get ready for upcoming blockbusters</p>
            </div>
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/movies")}
              className="hidden sm:flex items-center gap-2 text-primary hover:text-primary hover:bg-primary/10"
              data-testid="button-view-all-coming-soon"
            >
                View All <ArrowRight className="w-4 h-4" />
            </Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {comingSoon.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
            </div>
        </div>
      </section>
    </div>
  );
}
