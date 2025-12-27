import { Link } from "wouter";
import { type Movie } from "@shared/schema";
import { Star, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link href={`/movie/${movie.id}`}>
      <motion.div 
        whileHover={{ y: -8 }}
        className="group relative flex flex-col gap-3 cursor-pointer"
      >
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-muted shadow-xl shadow-black/20">
          {/* Image */}
          <img 
            src={movie.posterUrl} 
            alt={movie.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

          {/* Floating Badge */}
          <div className="absolute top-3 left-3">
            <Badge variant="secondary" className="bg-black/60 backdrop-blur-md border border-white/10 text-xs font-semibold">
              {movie.rating}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-1">
          <h3 className="text-lg font-bold leading-tight group-hover:text-primary transition-colors line-clamp-1">
            {movie.title}
          </h3>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{movie.genre}</span>
            <div className="flex items-center gap-1 text-yellow-500">
              <Star className="w-3 h-3 fill-current" />
              <span className="font-medium text-foreground">4.8</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
            <Clock className="w-3 h-3" />
            <span>{Math.floor(movie.duration / 60)}h {movie.duration % 60}m</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
