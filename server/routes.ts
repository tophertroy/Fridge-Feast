import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  const openai = new OpenAI({
    apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
    baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  });

  app.post(api.recipes.generate.path, async (req, res) => {
    try {
      const { ingredients } = api.recipes.generate.input.parse(req.body);

      const prompt = `
        You are a world-class chef. Create 3 distinct, elegant recipes using some or all of these ingredients: ${ingredients.join(", ")}.
        You can assume basic pantry staples (oil, salt, pepper, flour, etc.) are available.
        Return ONLY a valid JSON object with a key 'recipes' containing an array of objects. 
        Each object must have these fields:
        - title: string (Elegant name)
        - description: string (Appetizing description, 1-2 sentences)
        - ingredients: array of strings (List of ingredients with quantities)
        - instructions: array of strings (Step-by-step instructions)
        - cookingTime: string (e.g. "45 mins")
        - difficulty: string (Easy, Medium, or Hard)
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [{ role: "system", content: "You are a helpful assistant that outputs JSON." }, { role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      const content = response.choices[0].message.content;
      if (!content) throw new Error("No content received from AI");

      const parsed = JSON.parse(content);
      const recipeList = parsed.recipes || [];

      // Log to DB
      await storage.logRecipe(ingredients, recipeList);

      res.json(recipeList);
    } catch (error) {
        console.error("Recipe generation error:", error);
        res.status(500).json({ message: "Failed to generate recipes" });
    }
  });

  return httpServer;
}
