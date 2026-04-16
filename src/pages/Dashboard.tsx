import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { dashboardStats } from "@/data/agencies";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="container mx-auto space-y-8 px-4 py-10">
        <section className="border border-border p-6">
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">User dashboard</p>
          <h1 className="mt-2 font-display text-5xl">Hirer + Agency snapshot</h1>
        </section>

        <section className="grid gap-px bg-border md:grid-cols-4">
          {dashboardStats.map((stat) => (
            <article key={stat.label} className="bg-background p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</p>
              <p className="mt-3 font-display text-4xl">{stat.value}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="border border-border p-6">
            <h2 className="font-display text-3xl">Hirer panel</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>• Active project briefs</li>
              <li>• Bid and contract timeline</li>
              <li>• Chat summaries and meeting notes</li>
            </ul>
          </article>

          <article className="border border-border p-6">
            <h2 className="font-display text-3xl">Agency panel</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>• New lead alerts</li>
              <li>• Win-rate and response metrics</li>
              <li>• Gamified review badge progress</li>
            </ul>
          </article>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
