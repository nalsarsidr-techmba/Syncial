import { Dispatch, SetStateAction } from "react";

export interface FilterState {
  budget: string;
  location: string;
  niche: string;
  rating: string;
  hourlyRate: string;
  followers: string;
}

interface AgencyFiltersProps {
  filters: FilterState;
  setFilters: Dispatch<SetStateAction<FilterState>>;
  onMatchMe: () => void;
}

const fieldClass = "h-11 w-full rounded-none border border-border bg-background px-4 text-sm text-foreground outline-none transition-colors focus:border-foreground";

const AgencyFilters = ({ filters, setFilters, onMatchMe }: AgencyFiltersProps) => {
  return (
    <aside className="space-y-5 border border-border bg-card p-6">
      <div>
        <p className="text-xs uppercase tracking-[0.26em] text-muted-foreground">Find agencies for your growth</p>
        <h2 className="mt-2 font-display text-3xl text-foreground">Advanced filters</h2>
      </div>

      <div className="space-y-4">
        <select className={fieldClass} value={filters.budget} onChange={(e) => setFilters((prev) => ({ ...prev, budget: e.target.value }))}>
          <option value="all">Budget: Any</option>
          <option value="1000">$1K+</option>
          <option value="5000">$5K+</option>
          <option value="10000">$10K+</option>
          <option value="50000">$50K+</option>
          <option value="100000">$100K+</option>
        </select>

        <select className={fieldClass} value={filters.location} onChange={(e) => setFilters((prev) => ({ ...prev, location: e.target.value }))}>
          <option value="all">Location: Global</option>
          <option value="India">India-focused</option>
          <option value="UK">UK</option>
          <option value="USA">USA</option>
          <option value="France">France</option>
        </select>

        <select className={fieldClass} value={filters.niche} onChange={(e) => setFilters((prev) => ({ ...prev, niche: e.target.value }))}>
          <option value="all">Niche: Any</option>
          <option value="Instagram">Instagram</option>
          <option value="TikTok">TikTok</option>
          <option value="YouTube">YouTube</option>
        </select>

        <select className={fieldClass} value={filters.rating} onChange={(e) => setFilters((prev) => ({ ...prev, rating: e.target.value }))}>
          <option value="all">Rating: Any</option>
          <option value="4.5">4.5+</option>
          <option value="4.8">4.8+</option>
        </select>

        <select className={fieldClass} value={filters.hourlyRate} onChange={(e) => setFilters((prev) => ({ ...prev, hourlyRate: e.target.value }))}>
          <option value="all">Hourly rate: Any</option>
          <option value="150">Under $150/hr</option>
          <option value="220">Under $220/hr</option>
        </select>

        <select className={fieldClass} value={filters.followers} onChange={(e) => setFilters((prev) => ({ ...prev, followers: e.target.value }))}>
          <option value="all">Min followers required</option>
          <option value="5000">5K+</option>
          <option value="10000">10K+</option>
          <option value="20000">20K+</option>
        </select>
      </div>

      <button
        onClick={onMatchMe}
        className="h-12 w-full rounded-none bg-foreground px-4 text-sm uppercase tracking-[0.24em] text-background transition-opacity hover:opacity-90"
      >
        Match Me
      </button>
    </aside>
  );
};

export default AgencyFilters;
