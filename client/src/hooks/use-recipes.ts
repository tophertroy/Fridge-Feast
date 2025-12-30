import { useMutation } from "@tanstack/react-query";
import { api, type GenerateRecipeRequest, type GenerateRecipeResponse } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useGenerateRecipes() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: GenerateRecipeRequest) => {
      // Validate input using Zod schema from routes
      const validated = api.recipes.generate.input.parse(data);

      const res = await fetch(api.recipes.generate.path, {
        method: api.recipes.generate.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to generate recipes");
      }

      const responseData = await res.json();
      // Validate response using Zod schema from routes
      return api.recipes.generate.responses[200].parse(responseData);
    },
    onError: (error) => {
      toast({
        title: "Kitchen Error",
        description: error.message || "The chef is having trouble reading your ingredients.",
        variant: "destructive",
      });
    },
  });
}
