import { motion } from "framer-motion";
import { Clock, ChefHat, Flame } from "lucide-react";

interface Recipe {
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  cookingTime: string;
  difficulty: string;
}

interface RecipeCardProps {
  recipe: Recipe;
  index: number;
}

export function RecipeCard({ recipe, index }: RecipeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="bg-white p-8 rounded-sm shadow-md border border-stone-200 relative overflow-hidden group hover:shadow-xl transition-shadow duration-300"
    >
      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-[150%] h-[20px] bg-primary rotate-45 transform translate-x-6 -translate-y-2 group-hover:bg-accent transition-colors duration-500" />
      </div>

      <div className="mb-6 border-b-2 border-primary/10 pb-4">
        <h3 className="text-3xl font-serif font-bold text-primary mb-2 leading-tight">
          {recipe.title}
        </h3>
        <p className="font-serif italic text-muted-foreground text-lg">
          {recipe.description}
        </p>
      </div>

      <div className="flex items-center gap-6 mb-8 text-sm font-bold tracking-wider text-stone-600 uppercase">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-accent" />
          <span>{recipe.cookingTime}</span>
        </div>
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-accent" />
          <span>{recipe.difficulty}</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h4 className="font-serif font-bold text-lg mb-4 flex items-center gap-2 text-primary border-b border-stone-200 pb-2">
            <span className="font-script text-2xl text-accent">Mise en place</span>
            <span className="text-xs uppercase tracking-widest text-muted-foreground ml-auto">Ingredients</span>
          </h4>
          <ul className="space-y-2">
            {recipe.ingredients.map((ing, i) => (
              <li key={i} className="flex items-baseline gap-2 text-sm md:text-base leading-relaxed text-stone-700">
                <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-2" />
                <span>{ing}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif font-bold text-lg mb-4 flex items-center gap-2 text-primary border-b border-stone-200 pb-2">
            <span className="font-script text-2xl text-accent">Execution</span>
            <span className="text-xs uppercase tracking-widest text-muted-foreground ml-auto">Method</span>
          </h4>
          <ol className="space-y-4">
            {recipe.instructions.map((step, i) => (
              <li key={i} className="flex gap-4 text-sm md:text-base leading-relaxed text-stone-700">
                <span className="font-serif font-bold text-accent text-lg tabular-nums">
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </motion.div>
  );
}
