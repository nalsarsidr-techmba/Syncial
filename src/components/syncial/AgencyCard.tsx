import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Star } from "lucide-react";
import { Agency } from "@/data/agencies";
import { Button } from "@/components/ui/button";

interface AgencyCardProps {
  agency: Agency;
  onCompare?: (agencyId: string) => void;
}

const AgencyCard = ({ agency, onCompare }: AgencyCardProps) => {
  return (
    <article className="group overflow-hidden rounded-none border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_-30px_hsl(var(--foreground)/0.18)]">
      <Link to={`/agencies/${agency.slug}`} className="block overflow-hidden">
        <img
          src={agency.cardImage}
          alt={`${agency.name} campaign preview`}
          loading="lazy"
          className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <h3 className="font-display text-2xl text-foreground">{agency.name}</h3>
              {agency.verified && <BadgeCheck className="h-4 w-4 text-foreground" />}
            </div>
            <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">{agency.category} · {agency.location}</p>
          </div>
          <div className="text-right">
            <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">AI match</p>
            <p className="font-display text-2xl text-foreground">{agency.matchScore}%</p>
          </div>
        </div>

        <p className="max-w-xl text-sm leading-6 text-muted-foreground">{agency.description}</p>

        <div className="flex flex-wrap gap-2">
          {agency.services.map((service) => (
            <span key={service} className="border border-border px-3 py-1 text-xs uppercase tracking-[0.2em] text-foreground">
              {service}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 border-y border-border py-4 text-sm text-foreground md:grid-cols-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Budget</p>
            <p>{agency.budget >= 100000 ? "$100K+" : `$${Math.round(agency.budget / 1000)}K+`}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Rate</p>
            <p>{agency.hourlyRate}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Rating</p>
            <p className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-foreground text-foreground" />{agency.rating}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Reviews</p>
            <p>{agency.reviews}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 md:flex-row">
          <Button asChild variant="outline" className="flex-1 rounded-none border-foreground text-foreground hover:bg-secondary">
            <Link to={`/agencies/${agency.slug}`}>View profile <ArrowRight className="h-4 w-4" /></Link>
          </Button>
          <Button variant="ghost" onClick={() => onCompare?.(agency.id)} className="rounded-none border border-border hover:bg-secondary">
            Compare
          </Button>
        </div>
      </div>
    </article>
  );
};

export default AgencyCard;
