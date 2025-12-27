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
    
    const movies_data = [
      {
        title: "Spider-Man: No Way Home",
        status: "now_showing",
        description: "With Spider-Man's identity now revealed, Peter Parker must ask Doctor Strange for help.",
        genre: "Action, Sci-Fi",
        rating: "PG-13",
        duration: 148,
        posterUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/JfVOs4VSpmA",
        cast: [
          { name: "Tom Holland", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Benedict Cumberbatch", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("2021-12-17"),
      },
      {
        title: "Inception",
        status: "now_showing",
        description: "A skilled thief steals corporate secrets through the use of dream-sharing technology.",
        genre: "Sci-Fi, Thriller",
        rating: "PG-13",
        duration: 148,
        posterUrl: "https://images.unsplash.com/photo-1534359144618-8a16fed7dd18?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1518992028580-7f3e7fab4e9e?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/YoHD_XwrzKc",
        cast: [
          { name: "Leonardo DiCaprio", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Marion Cotillard", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("2010-07-16"),
      },
      {
        title: "The Dark Knight",
        status: "now_showing",
        description: "The Joker wreaks havoc on Gotham and forces Batman to confront his own moral code.",
        genre: "Action, Crime",
        rating: "PG-13",
        duration: 152,
        posterUrl: "https://images.unsplash.com/photo-1509347528160-9a9e33742cd4?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1478720568477-152d9b164e63?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/EXeTwQWrcwY",
        cast: [
          { name: "Christian Bale", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Heath Ledger", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("2008-07-18"),
      },
      {
        title: "Pathaan",
        status: "now_showing",
        description: "A RAW agent uncovers a dangerous conspiracy that threatens the entire nation.",
        genre: "Action, Thriller",
        rating: "A",
        duration: 147,
        posterUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/4ZfRDEz_z4Q",
        cast: [
          { name: "Shah Rukh Khan", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Deepika Padukone", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("2023-01-25"),
      },
      {
        title: "Avatar: The Way of Water",
        status: "now_showing",
        description: "Jake Sully's family is threatened and he must fight to protect them on Pandora.",
        genre: "Sci-Fi, Adventure",
        rating: "PG-13",
        duration: 192,
        posterUrl: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1506291213351-8526bd467d1d?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/d9MyW72EhRE",
        cast: [
          { name: "Sam Worthington", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Zoe Saldana", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("2022-12-16"),
      },
      {
        title: "Avengers: Endgame",
        status: "now_showing",
        description: "Earth's mightiest heroes face off against Thanos to save the universe.",
        genre: "Action, Sci-Fi",
        rating: "PG-13",
        duration: 181,
        posterUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/TcMBFSGVi1c",
        cast: [
          { name: "Robert Downey Jr.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Chris Evans", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("2019-04-26"),
      },
      {
        title: "Interstellar",
        status: "now_showing",
        description: "A team of astronauts travel through a wormhole to find a new habitable planet.",
        genre: "Sci-Fi, Drama",
        rating: "PG-13",
        duration: 169,
        posterUrl: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1506291213351-8526bd467d1d?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/zSID6AGUzuU",
        cast: [
          { name: "Matthew McConaughey", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Anne Hathaway", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("2014-11-07"),
      },
      {
        title: "The Matrix",
        status: "now_showing",
        description: "A computer hacker learns about the true nature of reality and his role in it.",
        genre: "Sci-Fi, Action",
        rating: "R",
        duration: 136,
        posterUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/vKQi3bBA1y8",
        cast: [
          { name: "Keanu Reeves", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Laurence Fishburne", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("1999-03-31"),
      },
      {
        title: "Dune",
        status: "coming_soon",
        description: "Paul Atreides travels to the dangerous planet Arrakis to ensure the future of his family.",
        genre: "Sci-Fi, Drama",
        rating: "PG-13",
        duration: 155,
        posterUrl: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1506291213351-8526bd467d1d?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/8g18jFHCLxQ",
        cast: [
          { name: "Timothée Chalamet", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Oscar Isaac", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("2021-10-22"),
      },
      {
        title: "Oppenheimer",
        status: "coming_soon",
        description: "The story of American scientist J. Robert Oppenheimer during the Manhattan Project.",
        genre: "Drama, History",
        rating: "R",
        duration: 180,
        posterUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/uYPbbksJxIE",
        cast: [
          { name: "Cillian Murphy", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Robert Downey Jr.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("2023-07-21"),
      },
      {
        title: "Gladiator",
        status: "coming_soon",
        description: "A former Roman General seeks revenge against the emperor who betrayed him.",
        genre: "Action, Drama",
        rating: "R",
        duration: 155,
        posterUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/owK1qxDsel8",
        cast: [
          { name: "Russell Crowe", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Joaquin Phoenix", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("2000-05-05"),
      },
      {
        title: "The Shawshank Redemption",
        status: "coming_soon",
        description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption.",
        genre: "Drama",
        rating: "R",
        duration: 142,
        posterUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/6hB3S9bIaco",
        cast: [
          { name: "Tim Robbins", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Morgan Freeman", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("1994-10-14"),
      },
      {
        title: "Top Gun: Maverick",
        status: "coming_soon",
        description: "Maverick leads a dangerous mission with a new generation of Top Gun graduates.",
        genre: "Action, Drama",
        rating: "PG-13",
        duration: 131,
        posterUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/gpNFXcA0q8Q",
        cast: [
          { name: "Tom Cruise", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Miles Teller", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("2022-05-27"),
      },
      {
        title: "Barbie",
        status: "coming_soon",
        description: "Barbie and Ken navigate the real world with unexpected consequences.",
        genre: "Comedy, Fantasy",
        rating: "PG-13",
        duration: 114,
        posterUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/qSqQvWEQ2xU",
        cast: [
          { name: "Margot Robbie", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Ryan Gosling", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("2023-07-21"),
      },
      {
        title: "Mission Impossible: Dead Reckoning",
        status: "coming_soon",
        description: "Ethan Hunt faces his most dangerous mission yet as he confronts a mysterious entity.",
        genre: "Action, Thriller",
        rating: "PG-13",
        duration: 163,
        posterUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/TKmlhq46CqI",
        cast: [
          { name: "Tom Cruise", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Hayley Atwell", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("2023-07-12"),
      },
      {
        title: "The Godfather",
        status: "coming_soon",
        description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire.",
        genre: "Crime, Drama",
        rating: "R",
        duration: 175,
        posterUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/KfJW08PCOA0",
        cast: [
          { name: "Marlon Brando", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Al Pacino", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("1972-03-24"),
      },
      {
        title: "Parasite",
        status: "coming_soon",
        description: "A poor family schemes their way into employment with a wealthy household.",
        genre: "Thriller, Drama",
        rating: "R",
        duration: 132,
        posterUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/5xH0HfJHsGk",
        cast: [
          { name: "Song Kang-ho", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Lee Sun-kyun", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("2019-05-30"),
      },
      {
        title: "Joker",
        status: "coming_soon",
        description: "A failed stand-up comedian descends into mental illness and violence in Gotham City.",
        genre: "Crime, Drama",
        rating: "R",
        duration: 122,
        posterUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/t433PEQvMrw",
        cast: [
          { name: "Joaquin Phoenix", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Robert De Niro", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("2019-10-04"),
      },
      {
        title: "Pulp Fiction",
        status: "coming_soon",
        description: "The lives of two mob hitmen, a boxer, and a gangster's wife intertwine in four tales.",
        genre: "Crime, Drama",
        rating: "R",
        duration: 154,
        posterUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
        backdropUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200",
        trailerUrl: "https://www.youtube.com/embed/s7EdQ4FqSTM",
        cast: [
          { name: "John Travolta", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
          { name: "Samuel L. Jackson", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
        ],
        releaseDate: new Date("1994-10-14"),
      },
    ];

    for (const movie of movies_data) {
      await storage.createMovie(movie);
    }

    const cinemas_data = [
      { name: "Cinepax IMAX", location: "Downtown Mall" },
      { name: "Nuplex Cinema", location: "City Center" },
      { name: "Mega Cineplex", location: "North Plaza" },
      { name: "Grand Screen", location: "East End" },
    ];

    const createdCinemas = [];
    for (const cinema of cinemas_data) {
      createdCinemas.push(await storage.createCinema(cinema));
    }

    const allMovies = await storage.getMovies();
    const times = ["10:00 AM", "1:30 PM", "4:45 PM", "7:30 PM", "10:00 PM"];
    let showtimeCount = 0;

    for (let i = 0; i < allMovies.length; i++) {
      for (let j = 0; j < createdCinemas.length; j++) {
        for (let k = 0; k < 2; k++) { // 2 showtimes per movie per cinema
          const daysOffset = k + Math.floor(i / 5);
          const timeIndex = (showtimeCount++) % times.length;
          const timeStr = times[timeIndex];
          const [hours, mins] = timeStr.split(":").map(t => parseInt(t));
          const ampm = timeStr.includes("PM") && hours !== 12 ? 1 : 0;
          const adjustedHours = (ampm ? (hours === 12 ? 12 : hours + 12) : (hours === 12 ? 0 : hours));
          
          const startTime = new Date();
          startTime.setDate(startTime.getDate() + daysOffset);
          startTime.setHours(adjustedHours, mins, 0, 0);

          await storage.createShowtime({
            movieId: allMovies[i].id,
            cinemaId: createdCinemas[j].id,
            startTime,
            price: 1500 + (j * 200), // Price varies by cinema
          });
        }
      }
    }

    console.log("Seeding complete.");
  }

  return httpServer;
}
