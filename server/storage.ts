import { recipes, type Recipe } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // We can add logging here later if needed
  logRecipe(ingredients: string[], recipeData: Recipe[]): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async logRecipe(ingredients: string[], recipeData: Recipe[]): Promise<void> {
    await db.insert(recipes).values({
        ingredients: ingredients.join(", "),
        recipeData: recipeData
    });
  }
}

export const storage = new DatabaseStorage();
