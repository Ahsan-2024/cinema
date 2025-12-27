import { users, movies, cinemas, showtimes, bookings, type User, type InsertUser, type Movie, type InsertBooking } from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>; // username is email
  createUser(user: InsertUser): Promise<User>;

  getMovies(): Promise<Movie[]>;
  getMovie(id: number): Promise<Movie | undefined>;
  
  getCinemas(): Promise<any[]>;
  getShowtimes(movieId?: number, cinemaId?: number): Promise<any[]>;
  getShowtime(id: number): Promise<any | undefined>;
  
  createBooking(booking: InsertBooking): Promise<any>;
  getBookings(userId: number): Promise<any[]>;

  // Seeding helpers
  createMovie(movie: any): Promise<Movie>;
  createCinema(cinema: any): Promise<any>;
  createShowtime(showtime: any): Promise<any>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getMovies(): Promise<Movie[]> {
    return await db.select().from(movies);
  }

  async getMovie(id: number): Promise<Movie | undefined> {
    const [movie] = await db.select().from(movies).where(eq(movies.id, id));
    return movie;
  }

  async getCinemas(): Promise<any[]> {
    return await db.select().from(cinemas);
  }

  async getShowtimes(movieId?: number, cinemaId?: number): Promise<any[]> {
    let query = db.select().from(showtimes);
    if (movieId) {
      // @ts-ignore
      query = query.where(eq(showtimes.movieId, movieId));
    }
    if (cinemaId) {
      // @ts-ignore
      if (movieId) {
         // This is a simplified version, Drizzle query builder logic can be more complex
         // For now, I'll filter in memory if I can't chain well or use 'and'
         return await db.select().from(showtimes).where(and(movieId ? eq(showtimes.movieId, movieId) : undefined, eq(showtimes.cinemaId, cinemaId)));
      }
       // @ts-ignore
      query = query.where(eq(showtimes.cinemaId, cinemaId));
    }
    return await query;
  }

  async getShowtime(id: number): Promise<any | undefined> {
    const [showtime] = await db.select().from(showtimes).where(eq(showtimes.id, id));
    return showtime;
  }

  async createBooking(booking: InsertBooking): Promise<any> {
    const [b] = await db.insert(bookings).values(booking).returning();
    return b;
  }

  async getBookings(userId: number): Promise<any[]> {
    return await db.select().from(bookings).where(eq(bookings.userId, userId));
  }

  async createMovie(movie: any): Promise<Movie> {
    const [m] = await db.insert(movies).values(movie).returning();
    return m;
  }
  
  async createCinema(cinema: any): Promise<any> {
    const [c] = await db.insert(cinemas).values(cinema).returning();
    return c;
  }

  async createShowtime(showtime: any): Promise<any> {
    const [s] = await db.insert(showtimes).values(showtime).returning();
    return s;
  }
}

export const storage = new DatabaseStorage();
