import { z } from 'zod';
import { insertGameSessionSchema, gameSessions } from './schema';

export const errorSchemas = {
  notFound: z.object({ message: z.string() }),
  badRequest: z.object({ message: z.string() }),
};

export const api = {
  game: {
    create: {
      method: 'POST' as const,
      path: '/api/game/start',
      input: z.object({ playerName: z.string() }),
      responses: {
        201: z.custom<typeof gameSessions.$inferSelect>(),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/game/:id',
      responses: {
        200: z.custom<any>(), // Typed as GameStateResponse in usage
        404: errorSchemas.notFound,
      },
    },
    action: {
      method: 'POST' as const,
      path: '/api/game/:id/action',
      input: z.object({ actionId: z.string() }),
      responses: {
        200: z.custom<any>(),
        400: errorSchemas.badRequest,
      },
    },
    write: {
      method: 'POST' as const,
      path: '/api/game/:id/write',
      input: z.object({ selectedOptionId: z.number() }),
      responses: {
        200: z.custom<any>(),
        400: errorSchemas.badRequest,
      },
    },
    combat: {
      method: 'POST' as const,
      path: '/api/game/:id/combat',
      input: z.object({ actionType: z.enum(["attack", "defend", "persuade"]) }),
      responses: {
        200: z.custom<any>(),
        400: errorSchemas.badRequest,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
