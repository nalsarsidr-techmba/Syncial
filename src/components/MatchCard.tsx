import { Star, BadgeCheck, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

interface MatchCardProps {
  name: string;
  category: string;
  score: number;
  rating: number;
  reviews: number;
  tags: string[];
  description: string;
  avatar: string;
  delay?: number;
}

const MatchCard = ({ name, category, score, rating, reviews, tags, description, avatar, delay = 0 }: MatchCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay }}
      className="group bg-card border border-border rounded-xl p-5 hover:shadow-[var(--shadow-card-hover)] transition-all duration-300 cursor-pointer"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-xl font-display font-bold text-primary shrink-0">
          {avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h3 className="font-display font-bold text-foreground truncate">{name}</h3>
            <BadgeCheck className="w-4 h-4 text-primary shrink-0" />
          </div>
          <p className="text-sm text-muted-foreground">{category}</p>
        </div>
        <div className="bg-primary/10 text-primary font-bold text-sm px-3 py-1 rounded-lg shrink-0">
          {score}% match
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {tags.map((tag) => (
          <span key={tag} className="text-xs bg-secondary text-secondary-foreground px-2.5 py-1 rounded-md font-medium">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center gap-1.5">
          <Star className="w-4 h-4 text-accent fill-accent" />
          <span className="text-sm font-semibold text-foreground">{rating}</span>
          <span className="text-xs text-muted-foreground">({reviews})</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MessageSquare className="w-3.5 h-3.5" />
          Quick responder
        </div>
      </div>
    </motion.div>
  );
};

export default MatchCard;
