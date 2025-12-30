import { useState } from "react";
import { useGenerateRecipes } from "@/hooks/use-recipes";
import { IngredientInput } from "@/components/IngredientInput";
import { RecipeCard } from "@/components/RecipeCard";
import { Utensils, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const { mutate: generateRecipes, data: recipes, isPending, isError } = useGenerateRecipes();

  const handleGenerate = () => {
    generateRecipes({ ingredients });
  };

  return (
    <div className="min-h-screen pb-24 paper-texture">
      {/* Header / Hero Section */}
      <header className="relative py-16 md:py-24 overflow-hidden border-b-4 border-double border-primary/20 bg-background">
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />
        
        <div className="container max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-12 bg-primary/40" />
              <Utensils className="w-6 h-6 text-primary" />
              <div className="h-px w-12 bg-primary/40" />
            </div>
            
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-primary mb-4 tracking-tight drop-shadow-sm">
              The AI Kitchen
            </h1>
            <p className="font-script text-3xl md:text-4xl text-accent mb-8 transform -rotate-2">
              Culinary magic from your pantry
            </p>
            
            <p className="max-w-xl mx-auto text-lg text-muted-foreground font-serif italic leading-relaxed">
              "Tell us what graces your pantry shelves, and our digital chef shall compose a menu worthy of the finest establishment."
            </p>
          </motion.div>
        </div>
      </header>

      <main className="container max-w-5xl mx-auto px-4 -mt-8 relative z-20">
        <IngredientInput
          ingredients={ingredients}
          setIngredients={setIngredients}
          onSubmit={handleGenerate}
          isPending={isPending}
        />

        {/* Results Section */}
        <div className="mt-20">
          {isPending && (
            <div className="flex flex-col items-center justify-center py-20 space-y-6">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Utensils className="w-6 h-6 text-primary animate-pulse" />
                </div>
              </div>
              <p className="font-serif text-xl italic text-primary animate-pulse">
                The chef is designing your menu...
              </p>
            </div>
          )}

          {recipes && recipes.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="gold-separator" />
              
              <div className="text-center mb-12">
                <h2 className="text-4xl font-serif font-bold text-primary mb-2">Today's Specials</h2>
                <p className="font-serif italic text-muted-foreground">Exquisitely curated for your ingredients</p>
              </div>

              <div className="space-y-12">
                {recipes.map((recipe, index) => (
                  <RecipeCard key={index} recipe={recipe} index={index} />
                ))}
              </div>
              
              <div className="gold-separator" />
              
              <div className="text-center py-8">
                 <p className="font-script text-2xl text-primary/60">Bon Appétit!</p>
              </div>
            </motion.div>
          )}

          {/* Empty State / Initial Greeting */}
          {!recipes && !isPending && !isError && (
            <div className="mt-24 text-center opacity-40">
              <BookOpen className="w-24 h-24 mx-auto mb-4 text-primary" />
              <p className="font-serif italic text-xl">Your personalized menu awaits...</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
