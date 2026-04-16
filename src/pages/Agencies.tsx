import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AgencyCard from "@/components/syncial/AgencyCard";
import AgencyFilters, { FilterState } from "@/components/syncial/AgencyFilters";
import { agencies, AgencyCategory } from "@/data/agencies";

const categoryOptions: AgencyCategory[] = ["Social Media", "Influencer Marketing", "Product Promo"];

const initialFilters: FilterState = {
  budget: "all",
  location: "all",
  niche: "all",
  rating: "all",
  hourlyRate: "all",
  followers: "all",
};

const Agencies = () => {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState(initialFilters);
  const [activeCategory, setActiveCategory] = useState<AgencyCategory | "all">("all");
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat && categoryOptions.includes(cat as AgencyCategory)) {
      setActiveCategory(cat as AgencyCategory);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    return agencies.filter((agency) => {
      const categoryOk = activeCategory === "all" || agency.category === activeCategory;
      const budgetOk = filters.budget === "all" || agency.budget >= Number(filters.budget);
      const locationOk = filters.location === "all" || agency.location.includes(filters.location);
      const nicheOk = filters.niche === "all" || agency.niche.includes(filters.niche);
      const ratingOk = filters.rating === "all" || agency.rating >= Number(filters.rating);
      const hourlyMax = filters.hourlyRate === "all" ? Number.POSITIVE_INFINITY : Number(filters.hourlyRate);
      const hourlyTop = Number(agency.hourlyRate.split("-")[1]?.replace(/[^\d]/g, "") || 999);
      const hourlyOk = hourlyTop <= hourlyMax;
      const followersOk = filters.followers === "all" || agency.minFollowersRequired >= Number(filters.followers);
      return categoryOk && budgetOk && locationOk && nicheOk && ratingOk && hourlyOk && followersOk;
    });
  }, [filters, activeCategory]);

  const runMatch = () => {
    const ids = filtered
      .slice()
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 4)
      .map((agency) => agency.id);
    setShortlistedIds(ids);
  };

  const onCompare = (agencyId: string) => {
    setCompareIds((prev) => (prev.includes(agencyId) ? prev.filter((id) => id !== agencyId) : prev.length >= 3 ? prev : [...prev, agencyId]));
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="container mx-auto space-y-8 px-4 py-8">
        <div className="border border-border p-6">
          <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Marketplace</p>
          <h1 className="mt-3 font-display text-5xl">Browse and compare agencies</h1>
          <p className="mt-3 text-sm text-muted-foreground">Niche-focused discovery for startups and creators with AI shortlisting.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["all", ...categoryOptions] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`border px-4 py-2 text-xs uppercase tracking-[0.2em] transition-colors ${activeCategory === cat ? "border-foreground bg-foreground text-background" : "border-border text-foreground hover:border-foreground"}`}
            >
              {cat === "all" ? "All Categories" : cat}
            </button>
          ))}
        </div>

        {shortlistedIds.length > 0 && (
          <section className="border border-border bg-secondary p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">AI shortlist generated</p>
            <p className="mt-2 text-sm text-foreground">Top matches are highlighted below based on your active filters.</p>
          </section>
        )}

        <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
          <AgencyFilters filters={filters} setFilters={setFilters} onMatchMe={runMatch} />

          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border border-border p-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <span>{filtered.length} agencies</span>
              <span>Compare selected: {compareIds.length}/3</span>
              <a href="/compare" className="text-foreground underline-offset-4 hover:underline">Open comparison</a>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {filtered.slice(0, 12).map((agency) => (
                <div key={agency.id} className={shortlistedIds.includes(agency.id) ? "ring-1 ring-foreground" : ""}>
                  <AgencyCard agency={agency} onCompare={onCompare} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Agencies;
