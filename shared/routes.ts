import { z } from 'zod';
import { insertUserSchema, insertMovieSchema, insertCinemaSchema, insertShowtimeSchema, insertBookingSchema, users, movies, cinemas, showtimes, bookings } from './schema';

export const errorSchemas = {
  validation: z.object({ message: z.string(), field: z.string().optional() }),
  notFound: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
  unauthorized: z.object({ message: z.string() }),
};

export const api = {
  auth: {
    register: {
      method: 'POST' as const,
      path: '/api/register',
      input: insertUserSchema,
      responses: { 201: z.custom<typeof users.$inferSelect>(), 400: errorSchemas.validation }
    },
    login: {
      method: 'POST' as const,
      path: '/api/login',
      input: z.object({ username: z.string(), password: z.string() }),
      responses: { 200: z.custom<typeof users.$inferSelect>(), 401: errorSchemas.unauthorized }
    },
    logout: {
      method: 'POST' as const,
      path: '/api/logout',
      responses: { 200: z.void() }
    },
    me: {
      method: 'GET' as const,
      path: '/api/user',
      responses: { 200: z.custom<typeof users.$inferSelect>().nullable() }
    }
  },
  movies: {
    list: {
      method: 'GET' as const,
      path: '/api/movies',
      responses: { 200: z.array(z.custom<typeof movies.$inferSelect>()) }
    },
    get: {
      method: 'GET' as const,
      path: '/api/movies/:id',
      responses: { 200: z.custom<typeof movies.$inferSelect>(), 404: errorSchemas.notFound }
    }
  },
  cinemas: {
    list: {
      method: 'GET' as const,
      path: '/api/cinemas',
      responses: { 200: z.array(z.custom<typeof cinemas.$inferSelect>()) }
    }
  },
  showtimes: {
    list: {
      method: 'GET' as const,
      path: '/api/showtimes',
      input: z.object({ movieId: z.string().optional(), cinemaId: z.string().optional() }).optional(),
      responses: { 200: z.array(z.custom<typeof showtimes.$inferSelect>()) }
    },
    get: {
      method: 'GET' as const,
      path: '/api/showtimes/:id',
      responses: { 200: z.custom<typeof showtimes.$inferSelect>(), 404: errorSchemas.notFound }
    }
  },
  bookings: {
    create: {
      method: 'POST' as const,
      path: '/api/bookings',
      input: insertBookingSchema,
      responses: { 201: z.custom<typeof bookings.$inferSelect>(), 400: errorSchemas.validation }
    },
    list: {
      method: 'GET' as const,
      path: '/api/bookings',
      responses: { 200: z.array(z.custom<typeof bookings.$inferSelect>()) }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url = url.replace(`:${key}`, String(value));
    });
  }
  return url;
}
