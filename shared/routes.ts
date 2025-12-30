import { z } from "zod";

export const api = {
  recipes: {
    generate: {
      method: "POST" as const,
      path: "/api/recipes/generate",
      input: z.object({
        ingredients: z.array(z.string()),
      }),
      responses: {
        200: z.array(z.object({
          title: z.string(),
          description: z.string(),
          ingredients: z.array(z.string()),
          instructions: z.array(z.string()),
          cookingTime: z.string(),
          difficulty: z.string(),
        })),
        500: z.object({ message: z.string() }),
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
