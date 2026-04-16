import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingCart, Trash2, ArrowLeft, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface CartItem {
  id: string;
  service: string;
  tier: string;
  price: number;
  agency: string;
  category: string;
}

const availableServices: CartItem[] = [
  { id: "s1", service: "Social Media Management", tier: "Launch", price: 4000, agency: "Monarch Social", category: "Social Media" },
  { id: "s2", service: "Social Media Management", tier: "Scale", price: 8500, agency: "Monarch Social", category: "Social Media" },
  { id: "s3", service: "Influencer Campaign", tier: "Starter", price: 3000, agency: "Prism Influence", category: "Influencer" },
  { id: "s4", service: "Influencer Campaign", tier: "Growth", price: 7500, agency: "Prism Influence", category: "Influencer" },
  { id: "s5", service: "Product Promo", tier: "Basic", price: 2500, agency: "ViralEdge", category: "Product" },
  { id: "s6", service: "Product Promo", tier: "Premium", price: 12000, agency: "ViralEdge", category: "Product" },
  { id: "s7", service: "UGC Production", tier: "Standard", price: 5000, agency: "ContentForge", category: "Influencer" },
  { id: "s8", service: "TikTok Strategy", tier: "Full Stack", price: 9000, agency: "Monarch Social", category: "Social Media" },
];

const filterTabs = ["All", "Social Media", "Influencer", "Product"];

const PostProject = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [step, setStep] = useState<"browse" | "checkout" | "confirmed">("browse");
  const [activeFilter, setActiveFilter] = useState("All");

  const addToCart = (item: CartItem) => {
    if (!cart.find((c) => c.id === item.id)) setCart((prev) => [...prev, item]);
  };

  const removeFromCart = (id: string) => setCart((prev) => prev.filter((c) => c.id !== id));

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + tax;

  const filtered = activeFilter === "All" ? availableServices : availableServices.filter((s) => s.category === activeFilter);

  if (step === "confirmed") {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main className="container mx-auto max-w-xl px-4 py-20 text-center space-y-6">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="border border-border p-10 space-y-5">
            <CheckCircle2 className="mx-auto h-12 w-12 text-foreground" />
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Order confirmed</p>
            <h1 className="font-display text-5xl">You're synced!</h1>
            <p className="text-sm text-muted-foreground">Your project brief has been sent to the selected agencies. Expect responses within 24 hours.</p>
            <p className="font-display text-3xl">${total.toLocaleString()}</p>
            <Link to="/dashboard" className="inline-block border border-foreground bg-foreground px-6 py-3 text-xs uppercase tracking-[0.2em] text-background">
              Go to dashboard
            </Link>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="container mx-auto space-y-8 px-4 py-10">
        {/* Header */}
        <section className="border border-border p-6 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                {step === "browse" ? "Sync Up" : "Checkout"}
              </p>
              <h1 className="mt-2 font-display text-4xl md:text-5xl">
                {step === "browse" ? "Pick your dream team" : "Review & confirm"}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                {step === "browse"
                  ? "Browse agency services, add what you need, and sync up with the best."
                  : "Almost there — review your selections and place your order."}
              </p>
            </div>
            {step === "browse" && cart.length > 0 && (
              <button
                onClick={() => setStep("checkout")}
                className="inline-flex h-11 items-center gap-2 bg-foreground px-6 text-xs uppercase tracking-[0.24em] text-background md:shrink-0"
              >
                <ShoppingCart className="h-3.5 w-3.5" /> Checkout ({cart.length})
              </button>
            )}
          </div>
        </section>

        {step === "browse" && (
          <>
            {/* Filter tabs */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {filterTabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  className={`shrink-0 border px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-colors ${
                    activeFilter === tab
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <section className="grid gap-8 lg:grid-cols-[1fr_340px]">
              <div className="grid gap-4 sm:grid-cols-2">
                {filtered.map((item) => {
                  const inCart = cart.find((c) => c.id === item.id);
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`border p-5 space-y-3 transition-colors ${inCart ? "border-foreground bg-card" : "border-border"}`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{item.agency}</p>
                        <span className="border border-border px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{item.category}</span>
                      </div>
                      <h3 className="font-display text-xl">{item.service}</h3>
                      <p className="text-sm text-muted-foreground">Tier: {item.tier}</p>
                      <div className="flex items-center justify-between pt-1">
                        <p className="font-display text-2xl">
                          ${item.price.toLocaleString()}
                          <span className="text-sm text-muted-foreground">/mo</span>
                        </p>
                        <button
                          onClick={() => (inCart ? removeFromCart(item.id) : addToCart(item))}
                          className={`border px-4 py-2 text-xs uppercase tracking-[0.2em] transition-colors ${
                            inCart
                              ? "border-foreground bg-foreground text-background"
                              : "border-border text-foreground hover:border-foreground"
                          }`}
                        >
                          {inCart ? "Added ✓" : "Add"}
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Mini cart sidebar */}
              <aside className="border border-border bg-card p-6 space-y-5 h-fit sticky top-24">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Your sync ({cart.length})</p>
                </div>
                {cart.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No services selected yet. Browse and add services to get started.</p>
                ) : (
                  <>
                    <div className="space-y-3">
                      {cart.map((item) => (
                        <div key={item.id} className="flex items-start justify-between border-b border-border pb-3">
                          <div>
                            <p className="text-sm text-foreground">{item.service}</p>
                            <p className="text-xs text-muted-foreground">{item.agency} · {item.tier}</p>
                          </div>
                          <div className="text-right flex items-center gap-3">
                            <p className="text-sm">${item.price.toLocaleString()}</p>
                            <button onClick={() => removeFromCart(item.id)} className="text-muted-foreground hover:text-foreground">
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${subtotal.toLocaleString()}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Tax (8%)</span><span>${tax.toLocaleString()}</span></div>
                      <div className="flex justify-between border-t border-border pt-2 font-display text-lg"><span>Total</span><span>${total.toLocaleString()}</span></div>
                    </div>
                    <button
                      onClick={() => setStep("checkout")}
                      className="h-12 w-full bg-foreground text-xs uppercase tracking-[0.24em] text-background"
                    >
                      Proceed to checkout
                    </button>
                  </>
                )}
              </aside>
            </section>
          </>
        )}

        {step === "checkout" && (
          <section className="grid gap-8 lg:grid-cols-[1fr_380px]">
            <div className="border border-border p-6 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Project details</p>
                <input className="h-11 w-full border border-border bg-background px-4 text-sm outline-none mb-3 focus:border-foreground" placeholder="Project title" />
                <textarea className="h-28 w-full border border-border bg-background p-4 text-sm outline-none focus:border-foreground" placeholder="Describe your campaign goals and timeline" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Payment method</p>
                <div className="space-y-3">
                  <input className="h-11 w-full border border-border bg-background px-4 text-sm outline-none focus:border-foreground" placeholder="Card number" />
                  <div className="grid grid-cols-2 gap-3">
                    <input className="h-11 w-full border border-border bg-background px-4 text-sm outline-none focus:border-foreground" placeholder="MM / YY" />
                    <input className="h-11 w-full border border-border bg-background px-4 text-sm outline-none focus:border-foreground" placeholder="CVC" />
                  </div>
                  <input className="h-11 w-full border border-border bg-background px-4 text-sm outline-none focus:border-foreground" placeholder="Name on card" />
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep("browse")} className="inline-flex h-11 items-center gap-2 border border-border px-5 text-xs uppercase tracking-[0.2em] text-foreground">
                  <ArrowLeft className="h-3.5 w-3.5" /> Back
                </button>
                <button onClick={() => setStep("confirmed")} className="h-11 flex-1 bg-foreground text-xs uppercase tracking-[0.24em] text-background">
                  Place order — ${total.toLocaleString()}
                </button>
              </div>
            </div>

            <aside className="border border-border bg-card p-6 space-y-4 h-fit">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Order summary</p>
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-sm border-b border-border pb-2">
                  <span className="text-muted-foreground">{item.service} ({item.tier})</span>
                  <span>${item.price.toLocaleString()}</span>
                </div>
              ))}
              <div className="space-y-2 text-sm pt-2">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${subtotal.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Tax (8%)</span><span>${tax.toLocaleString()}</span></div>
                <div className="flex justify-between border-t border-border pt-2 font-display text-lg"><span>Total</span><span>${total.toLocaleString()}</span></div>
              </div>
            </aside>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default PostProject;
