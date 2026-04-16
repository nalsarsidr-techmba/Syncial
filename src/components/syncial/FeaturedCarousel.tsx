import { Link } from "react-router-dom";
import { featuredAgencies } from "@/data/agencies";

const FeaturedCarousel = () => {
  return (
    <section className="border-y border-border bg-card py-8">
      <div className="overflow-x-auto">
        <div className="flex min-w-max gap-6 px-4 md:px-8 lg:px-12">
          {featuredAgencies.map((agency) => (
            <Link
              key={agency.id}
              to={`/agencies/${agency.slug}`}
              className="group block w-[280px] shrink-0 border border-border bg-background"
            >
              <img src={agency.cardImage} alt={`${agency.name} featured agency`} loading="lazy" className="h-72 w-full object-cover" />
              <div className="space-y-2 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Featured agency</p>
                <h3 className="font-display text-2xl text-foreground">{agency.name}</h3>
                <p className="text-sm text-muted-foreground">{agency.category} · {agency.location}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCarousel;
