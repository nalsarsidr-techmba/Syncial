import { Sliders } from "lucide-react";

const filters = [
  { label: "Bootstrap-friendly", emoji: "💰", active: true },
  { label: "Creative & Bold", emoji: "🎨", active: false },
  { label: "Data-driven", emoji: "📊", active: true },
  { label: "Fast turnaround", emoji: "⚡", active: false },
  { label: "Remote-first", emoji: "🌍", active: false },
  { label: "Startup-savvy", emoji: "🚀", active: true },
];

const FilterSidebar = () => {
  return (
    <div className="bg-card border border-border rounded-xl p-5 sticky top-24">
      <div className="flex items-center gap-2 mb-5">
        <Sliders className="w-4 h-4 text-primary" />
        <h3 className="font-display font-bold text-foreground text-sm">Smart Filters</h3>
      </div>

      <div className="space-y-2.5">
        {filters.map((f) => (
          <button
            key={f.label}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left ${
              f.active
                ? "bg-primary/10 text-primary border border-primary/20"
                : "bg-secondary text-secondary-foreground hover:bg-primary/5 border border-transparent"
            }`}
          >
            <span>{f.emoji}</span>
            <span>{f.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 pt-5 border-t border-border">
        <p className="text-xs text-muted-foreground mb-3 font-medium">Services</p>
        <div className="space-y-2">
          {["SEO & Marketing", "Web Development", "Brand Design", "Logistics", "Legal & Finance"].map((s) => (
            <label key={s} className="flex items-center gap-2.5 text-sm text-foreground cursor-pointer group">
              <div className="w-4 h-4 rounded border border-border group-hover:border-primary transition-colors flex items-center justify-center">
                {s === "SEO & Marketing" && <div className="w-2.5 h-2.5 rounded-sm bg-primary" />}
              </div>
              {s}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
