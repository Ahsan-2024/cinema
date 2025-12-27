import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useMovies() {
  return useQuery({
    queryKey: [api.movies.list.path],
    queryFn: async () => {
      const res = await fetch(api.movies.list.path);
      if (!res.ok) throw new Error("Failed to fetch movies");
      return api.movies.list.responses[200].parse(await res.json());
    },
  });
}

export function useMovie(id: number) {
  return useQuery({
    queryKey: [api.movies.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.movies.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch movie");
      return api.movies.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useCinemas() {
  return useQuery({
    queryKey: [api.cinemas.list.path],
    queryFn: async () => {
      const res = await fetch(api.cinemas.list.path);
      if (!res.ok) throw new Error("Failed to fetch cinemas");
      return api.cinemas.list.responses[200].parse(await res.json());
    },
  });
}

export function useShowtimes(movieId?: number, cinemaId?: number) {
  return useQuery({
    queryKey: [api.showtimes.list.path, { movieId, cinemaId }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (movieId) params.append("movieId", movieId.toString());
      if (cinemaId) params.append("cinemaId", cinemaId.toString());
      
      const res = await fetch(`${api.showtimes.list.path}?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch showtimes");
      return api.showtimes.list.responses[200].parse(await res.json());
    },
    enabled: !!movieId || !!cinemaId,
  });
}

export function useShowtime(id: number) {
  return useQuery({
    queryKey: [api.showtimes.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.showtimes.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch showtime");
      return api.showtimes.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}
