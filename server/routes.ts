import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth } from "./auth";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  setupAuth(app);

  // API Routes
  app.get(api.movies.list.path, async (req, res) => {
    const movies = await storage.getMovies();
    res.json(movies);
  });

  app.get(api.movies.get.path, async (req, res) => {
    const movie = await storage.getMovie(Number(req.params.id));
    if (!movie) return res.status(404).json({ message: "Movie not found" });
    res.json(movie);
  });

  app.get(api.cinemas.list.path, async (req, res) => {
    const cinemas = await storage.getCinemas();
    res.json(cinemas);
  });

  app.get(api.showtimes.list.path, async (req, res) => {
    const { movieId, cinemaId } = req.query;
    const showtimes = await storage.getShowtimes(
      movieId ? Number(movieId) : undefined,
      cinemaId ? Number(cinemaId) : undefined
    );
    res.json(showtimes);
  });
  
  app.get(api.showtimes.get.path, async (req, res) => {
    const showtime = await storage.getShowtime(Number(req.params.id));
    if (!showtime) return res.status(404).json({ message: "Showtime not found" });
    res.json(showtime);
  });

  app.post(api.bookings.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send("Unauthorized");
    try {
      const input = api.bookings.create.input.parse(req.body);
      const booking = await storage.createBooking(input);
      res.status(201).json(booking);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json(err.errors);
      } else {
        throw err;
      }
    }
  });

  app.get(api.bookings.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send("Unauthorized");
    // @ts-ignore
    const bookings = await storage.getBookings(req.user!.id);
    res.json(bookings);
  });

  // Seeding
  if ((await storage.getMovies()).length === 0) {
    console.log("Seeding database...");
    const movie1 = await storage.createMovie({
      title: "Inception",
      description: "A thief who steals corporate secrets through the use of dream-sharing technology...",
      genre: "Sci-Fi",
      rating: "PG-13",
      duration: 148,
      posterUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
      backdropUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200",
      releaseDate: new Date("2010-07-16"),
    });

    const movie2 = await storage.createMovie({
      title: "The Dark Knight",
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham...",
      genre: "Action",
      rating: "PG-13",
      duration: 152,
      posterUrl: "https://images.unsplash.com/photo-1509347528160-9a9e33742cd4?auto=format&fit=crop&q=80&w=600",
      backdropUrl: "https://images.unsplash.com/photo-1478720568477-152d9b164e63?auto=format&fit=crop&q=80&w=1200",
      releaseDate: new Date("2008-07-18"),
    });

    const cinema1 = await storage.createCinema({
      name: "Grand Cinema",
      location: "Downtown",
    });

    await storage.createShowtime({
      movieId: movie1.id,
      cinemaId: cinema1.id,
      startTime: new Date(Date.now() + 86400000), // Tomorrow
      price: 1500, // $15.00
    });
    
    await storage.createShowtime({
      movieId: movie2.id,
      cinemaId: cinema1.id,
      startTime: new Date(Date.now() + 86400000 * 2), // Day after tomorrow
      price: 1200, // $12.00
    });
    console.log("Seeding complete.");
  }

  return httpServer;
}
