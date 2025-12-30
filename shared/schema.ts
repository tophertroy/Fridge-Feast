import { pgTable, text, serial, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const recipes = pgTable("recipes", {
  id: serial("id").primaryKey(),
  ingredients: text("ingredients").notNull(),
  recipeData: jsonb("recipe_data").notNull(),
});

export const insertRecipeSchema = createInsertSchema(recipes).pick({
  ingredients: true,
  recipeData: true,
});

export type Recipe = {
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  cookingTime: string;
  difficulty: string;
};

export type GenerateRecipeRequest = {
  ingredients: string[];
};

export type GenerateRecipeResponse = Recipe[];
