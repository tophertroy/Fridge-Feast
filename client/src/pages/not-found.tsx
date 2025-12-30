import { Link } from "wouter";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background paper-texture p-4">
      <div className="max-w-md w-full text-center space-y-6 border-4 double-border border-primary/20 p-12 bg-white/50 backdrop-blur-sm rounded-lg shadow-xl">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-destructive/10 text-destructive mb-4">
          <AlertTriangle className="w-10 h-10" />
        </div>
        
        <h1 className="font-serif text-4xl font-bold text-primary">404 Page Not Found</h1>
        
        <p className="text-muted-foreground font-serif italic text-lg">
          The recipe you are looking for seems to have been lost in the kitchen chaos.
        </p>

        <div className="pt-6">
          <Link href="/" className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground font-serif font-bold rounded hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform duration-200">
            Return to Kitchen
          </Link>
        </div>
      </div>
    </div>
  );
}
