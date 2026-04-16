import { useState } from "react";
import { Search, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const suggestions = [
  "Find me an SEO partner for my DTC brand",
  "Who can handle logistics for my Shopify store?",
  "I need a creative agency that gets Gen Z",
  "Find a dev team for my SaaS MVP",
];

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 bg-background overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <Zap className="w-3.5 h-3.5" />
            AI-Powered Partner Matching
          </div>

          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-extrabold text-foreground leading-tight tracking-tight mb-6">
            Find Your Perfect
            <span className="text-gradient-ai block">Business Partner</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10">
            Stop scrolling directories. Our AI matches you with verified service partners that actually fit your vibe, budget, and goals.
          </p>

          {/* Search Bar */}
          <div className={`relative max-w-2xl mx-auto transition-shadow duration-300 rounded-2xl ${focused ? "animate-glow-border" : ""}`}>
            <div className="flex items-center bg-card border-2 border-border rounded-2xl px-5 py-3 gap-3 focus-within:border-primary transition-colors">
              <Search className="w-5 h-5 text-muted-foreground shrink-0" />
              <input
                type="text"
                placeholder="Describe what you need..."
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground text-base font-body"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
              />
              <Button variant="cta" size="sm" className="rounded-xl gap-1.5">
                Match Me <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Suggestion chips */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => setQuery(s)}
                className="text-xs bg-secondary text-secondary-foreground px-3 py-1.5 rounded-full hover:bg-primary/10 hover:text-primary transition-colors font-medium"
              >
                {s}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
