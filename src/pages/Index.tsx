import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Users, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FeaturedCarousel from "@/components/syncial/FeaturedCarousel";
import AvailabilityCalendar from "@/components/syncial/AvailabilityCalendar";
import SuccessStories from "@/components/syncial/SuccessStories";
import MobileAppPromo from "@/components/syncial/MobileAppPromo";
import { featuredAgencies } from "@/data/agencies";

const stats = [
  { label: "Agencies", value: "350K+" },
  { label: "Users", value: "1M+" },
  { label: "Verified reviews", value: "720K+" },
];

const categories = ["Social Media", "Influencer Marketing", "Product Promo"];

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="relative border-b border-border">
        <img
          src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1800&q=80"
          alt="Influencer team planning a product campaign"
          className="h-[70vh] w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-background/55" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl space-y-8">
              <p className="text-xs uppercase tracking-[0.26em] text-foreground">AI agency marketplace for influencers and startups</p>
              <h1 className="font-display text-5xl leading-tight md:text-7xl">Find agencies for your growth</h1>

              <div className="flex flex-col gap-3 border border-border bg-card p-3 md:flex-row">
                <input
                  placeholder="Search social, influencer, or product promo agencies"
                  className="h-12 flex-1 border border-border bg-background px-4 text-sm outline-none focus:border-foreground"
                />
                <Link to="/agencies" className="grid h-12 place-items-center bg-foreground px-6 text-xs uppercase tracking-[0.24em] text-background">
                  Search
                </Link>
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Link key={category} to={`/agencies?category=${encodeURIComponent(category)}`} className="border border-border bg-card px-4 py-2 text-xs uppercase tracking-[0.2em] hover:border-foreground transition-colors">
                    {category}
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="container mx-auto grid gap-px bg-border px-4 py-8 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-background p-6 text-center">
            <p className="font-display text-5xl">{stat.value}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* CTA Section */}
      <section className="border-y border-border bg-card">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-4xl text-center space-y-8"
          >
            <p className="text-xs uppercase tracking-[0.26em] text-muted-foreground">Why Syncial</p>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Stop cold-pitching. Start syncing with the right partner.
            </h2>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
              Whether you're a creator scaling your brand or a startup launching your first campaign — Syncial matches you with vetted agencies that actually get your niche.
            </p>

            <div className="grid gap-6 pt-4 md:grid-cols-3">
              {[
                { icon: Zap, title: "AI Matching", desc: "Tell us what you need. Our algorithm finds the perfect agency fit in seconds." },
                { icon: Users, title: "Vetted Partners", desc: "Every agency is reviewed and rated by real creators and founders like you." },
                { icon: TrendingUp, title: "Results First", desc: "Track campaign performance, compare bids, and only pay for what works." },
              ].map((item) => (
                <div key={item.title} className="border border-border bg-background p-6 text-left space-y-3">
                  <item.icon className="h-5 w-5 text-foreground" />
                  <h3 className="font-display text-lg">{item.title}</h3>
                  <p className="text-xs leading-5 text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center gap-3 pt-4 sm:flex-row sm:justify-center">
              <Link
                to="/sync-up"
                className="inline-flex h-12 items-center gap-2 bg-foreground px-8 text-xs uppercase tracking-[0.24em] text-background transition-opacity hover:opacity-90"
              >
                Sync Up Now <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/agencies"
                className="inline-flex h-12 items-center gap-2 border border-border px-8 text-xs uppercase tracking-[0.24em] text-foreground transition-colors hover:border-foreground"
              >
                Browse Agencies
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <FeaturedCarousel />

      <section className="container mx-auto px-4 py-20">
        <div className="mb-10 flex items-end justify-between gap-4 border-b border-border pb-5">
          <h2 className="font-display text-4xl">Top agency picks</h2>
          <Link to="/agencies" className="text-xs uppercase tracking-[0.24em] text-muted-foreground hover:text-foreground">View all agencies</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredAgencies.slice(0, 3).map((agency) => (
            <Link key={agency.id} to={`/agencies/${agency.slug}`} className="border border-border bg-card p-6">
              <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">{agency.topBadge}</p>
              <h3 className="mt-3 font-display text-3xl">{agency.name}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{agency.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <AvailabilityCalendar />
      <SuccessStories />
      <MobileAppPromo />
      <Footer />
    </div>
  );
};

export default Index;
