import { motion } from "framer-motion";
import { Shield, Users, Zap } from "lucide-react";

const stats = [
  { icon: Shield, label: "AI-Verified Partners", value: "2,400+" },
  { icon: Users, label: "Matches Made", value: "18K+" },
  { icon: Zap, label: "Avg. Match Time", value: "< 30s" },
];

const testimonials = [
  {
    text: "Found my dream dev team in literally 20 seconds. They just *get* my brand.",
    author: "Maya K.",
    role: "Founder, GlowCo",
  },
  {
    text: "Way better than scrolling Clutch for hours. The AI filter is insane 🔥",
    author: "Jordan T.",
    role: "CEO, DropShipX",
  },
  {
    text: "The compatibility score was spot on. Our SEO partner crushed Q4.",
    author: "Alex R.",
    role: "CMO, FreshBites",
  },
];

const TrustSection = () => {
  return (
    <section id="trust" className="py-20 bg-background-cool">
      <div className="container mx-auto px-4">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center bg-card border border-border rounded-xl p-6"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <p className="font-display text-3xl font-extrabold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials as chat bubbles */}
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-foreground">
            Real Talk From Real Founders
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative bg-card border border-border rounded-2xl p-5"
            >
              <p className="text-sm text-foreground leading-relaxed mb-4">"{t.text}"</p>
              <div>
                <p className="text-sm font-bold text-foreground">{t.author}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
              {/* Chat bubble tail */}
              <div className="absolute -bottom-2 left-8 w-4 h-4 bg-card border-b border-r border-border rotate-45" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
