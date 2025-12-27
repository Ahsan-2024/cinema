import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull().default("user"), // 'admin' or 'user'
  createdAt: timestamp("created_at").defaultNow(),
});

export const movies = pgTable("movies", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  genre: text("genre").notNull(),
  rating: text("rating").notNull(), // e.g. "PG-13"
  duration: integer("duration").notNull(), // in minutes
  posterUrl: text("poster_url").notNull(),
  backdropUrl: text("backdrop_url").notNull(),
  releaseDate: timestamp("release_date"),
  trailerUrl: text("trailer_url"),
  cast: jsonb("cast").$type<{ name: string; image: string }[]>(),
  status: text("status").notNull().default("now_showing"), // 'now_showing' or 'coming_soon'
});

export const cinemas = pgTable("cinemas", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  location: text("location").notNull(),
});

export const showtimes = pgTable("showtimes", {
  id: serial("id").primaryKey(),
  movieId: integer("movie_id").notNull(),
  cinemaId: integer("cinema_id").notNull(),
  startTime: timestamp("start_time").notNull(),
  price: integer("price").notNull(), // in cents
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  showtimeId: integer("showtime_id").notNull(),
  seats: jsonb("seats").notNull().$type<string[]>(), // Array of seat identifiers e.g. ["A1", "A2"]
  totalPrice: integer("total_price").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const showtimesRelations = relations(showtimes, ({ one }) => ({
  movie: one(movies, { fields: [showtimes.movieId], references: [movies.id] }),
  cinema: one(cinemas, { fields: [showtimes.cinemaId], references: [cinemas.id] }),
}));

export const bookingsRelations = relations(bookings, ({ one }) => ({
  user: one(users, { fields: [bookings.userId], references: [users.id] }),
  showtime: one(showtimes, { fields: [bookings.showtimeId], references: [showtimes.id] }),
}));

// Schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertMovieSchema = createInsertSchema(movies).omit({ id: true });
export const insertCinemaSchema = createInsertSchema(cinemas).omit({ id: true });
export const insertShowtimeSchema = createInsertSchema(showtimes).omit({ id: true });
export const insertBookingSchema = createInsertSchema(bookings).omit({ id: true, createdAt: true });

// Types
export type User = typeof users.$inferSelect;
export type Movie = typeof movies.$inferSelect;
export type Cinema = typeof cinemas.$inferSelect;
export type Showtime = typeof showtimes.$inferSelect;
export type Booking = typeof bookings.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertBooking = z.infer<typeof insertBookingSchema>;
