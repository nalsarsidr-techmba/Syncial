import { motion } from "framer-motion";
import { Smartphone, Bell, Heart, MessageCircle } from "lucide-react";

const features = [
  { icon: Heart, label: "Swipe & Save", desc: "Shortlist agencies with a swipe" },
  { icon: Bell, label: "Match Alerts", desc: "Instant notifications for new matches" },
  { icon: MessageCircle, label: "In-App Chat", desc: "Message agencies on the go" },
];

const MobileAppPromo = () => {
  return (
    <section className="border-t border-border py-20">
      <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs uppercase tracking-[0.26em] text-muted-foreground">Mobile app — Coming soon</p>
          <h2 className="mt-2 font-display text-4xl leading-tight text-foreground md:text-5xl">
            Hire on the move.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">
            Swipeable agency cards, saved shortlists, and instant match alerts — designed for thumb-first browsing.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {features.map((f) => (
              <div key={f.label} className="border border-border bg-card p-4 space-y-2">
                <f.icon className="h-4 w-4 text-foreground" />
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground">{f.label}</p>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex gap-3">
            <div className="h-11 border border-border bg-card px-5 grid place-items-center text-xs uppercase tracking-[0.2em] text-muted-foreground cursor-not-allowed">
              App Store
            </div>
            <div className="h-11 border border-border bg-card px-5 grid place-items-center text-xs uppercase tracking-[0.2em] text-muted-foreground cursor-not-allowed">
              Google Play
            </div>
          </div>
        </motion.div>

        {/* Phone mockup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto w-full max-w-[280px]"
        >
          <div className="relative border-[3px] border-foreground/20 rounded-[2rem] bg-card p-3 shadow-xl">
            {/* Notch */}
            <div className="mx-auto mb-3 h-5 w-24 rounded-full bg-foreground/10" />
            <div className="aspect-[9/17] rounded-xl bg-secondary overflow-hidden">
              <div className="p-4 space-y-3">
                {/* Status bar */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-medium text-foreground">Syncial</span>
                  <Smartphone className="h-3 w-3 text-muted-foreground" />
                </div>
                {/* Search */}
                <div className="h-8 rounded-md border border-border bg-background px-3 flex items-center">
                  <span className="text-[10px] text-muted-foreground">Search agencies...</span>
                </div>
                {/* Cards */}
                {["Monarch Social", "Prism Influence", "ViralEdge"].map((name, i) => (
                  <div key={name} className="rounded-lg border border-border bg-background p-3 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-medium text-foreground">{name}</span>
                      <span className="text-[9px] text-muted-foreground">★ 4.{8 - i}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-secondary">
                      <div className="h-full rounded-full bg-foreground/30" style={{ width: `${85 - i * 10}%` }} />
                    </div>
                    <span className="text-[9px] text-muted-foreground">{["Social Media", "Influencer", "Product Promo"][i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MobileAppPromo;
