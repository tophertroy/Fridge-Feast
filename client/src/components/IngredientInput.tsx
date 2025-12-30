import { useState, useRef } from "react";
import { X, Plus, ChefHat } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface IngredientInputProps {
  ingredients: string[];
  setIngredients: (ingredients: string[]) => void;
  onSubmit: () => void;
  isPending: boolean;
}

export function IngredientInput({ ingredients, setIngredients, onSubmit, isPending }: IngredientInputProps) {
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAdd = () => {
    if (inputValue.trim()) {
      const newIngredients = inputValue
        .split(",")
        .map((i) => i.trim())
        .filter((i) => i.length > 0);
      
      const uniqueIngredients = [...new Set([...ingredients, ...newIngredients])];
      setIngredients(uniqueIngredients);
      setInputValue("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  };

  const removeIngredient = (ingredient: string) => {
    setIngredients(ingredients.filter((i) => i !== ingredient));
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="paper-texture p-6 md:p-8 rounded-xl shadow-lg border border-primary/20 relative">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-background px-4 text-primary font-serif text-xl italic">
          From Your Pantry
        </div>

        <div className="space-y-4 pt-4">
          <div className="relative group">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter ingredients (e.g. chicken, garlic, lemon)..."
              className="w-full bg-transparent border-b-2 border-primary/20 text-lg py-3 px-2 focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/60 font-serif"
              disabled={isPending}
            />
            <button
              onClick={handleAdd}
              disabled={!inputValue.trim() || isPending}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-primary/60 hover:text-primary disabled:opacity-30 transition-colors"
            >
              <Plus className="w-6 h-6" />
            </button>
          </div>

          <div className="min-h-[100px] flex flex-wrap gap-2 content-start">
            <AnimatePresence>
              {ingredients.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full text-center py-8 text-muted-foreground font-script text-2xl"
                >
                  Your basket is empty...
                </motion.div>
              )}
              {ingredients.map((ingredient) => (
                <motion.span
                  key={ingredient}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground border border-primary/10 font-medium font-serif italic shadow-sm"
                >
                  {ingredient}
                  <button
                    onClick={() => removeIngredient(ingredient)}
                    className="hover:text-destructive transition-colors focus:outline-none"
                    disabled={isPending}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={onSubmit}
          disabled={ingredients.length === 0 || isPending}
          className={`
            group relative inline-flex items-center gap-3 px-10 py-4 
            bg-primary text-primary-foreground font-serif text-xl font-bold tracking-wide
            rounded-sm shadow-lg
            transition-all duration-300
            hover:shadow-xl hover:-translate-y-1 hover:bg-primary/90
            disabled:opacity-50 disabled:pointer-events-none
            menu-border border-primary-foreground/20 outline-primary/20
          `}
        >
          {isPending ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <ChefHat className="w-6 h-6" />
              </motion.div>
              <span>Consulting the Chef...</span>
            </>
          ) : (
            <>
              <ChefHat className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              <span>Create Menu</span>
            </>
          )}
        </button>
        <p className="mt-4 text-sm text-muted-foreground italic font-serif">
          Our chef will craft exclusive recipes based on your ingredients.
        </p>
      </div>
    </div>
  );
}
