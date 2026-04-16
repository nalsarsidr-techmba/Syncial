import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { agencies } from "@/data/agencies";

const AgencyProfile = () => {
  const { slug } = useParams();

  const agency = useMemo(() => agencies.find((item) => item.slug === slug), [slug]);

  if (!agency) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-20">
          <h1 className="font-display text-4xl">Agency not found</h1>
          <Link to="/agencies" className="mt-6 inline-block border border-border px-5 py-3 text-xs uppercase tracking-[0.2em]">Back to agencies</Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <section className="relative border-b border-border">
          <img src={agency.heroImage} alt={`${agency.name} hero`} className="h-[56vh] w-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-background/45" />
          <div className="absolute bottom-0 w-full border-t border-border bg-background/92">
            <div className="container mx-auto grid gap-4 px-4 py-6 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">{agency.topBadge}</p>
                <h1 className="mt-2 font-display text-5xl">{agency.name}</h1>
                <p className="mt-2 text-sm text-muted-foreground">{agency.category} · {agency.location} · {agency.availability}</p>
              </div>
              <Link to="/post-project" className="h-12 border border-foreground bg-foreground px-6 text-xs uppercase tracking-[0.22em] text-background inline-flex items-center">Hire this agency</Link>
            </div>
          </div>
        </section>

        <section className="container mx-auto grid gap-8 px-4 py-12 lg:grid-cols-[1fr_360px]">
          <div className="space-y-8">
            <article className="border border-border p-6">
              <h2 className="font-display text-3xl">Overview</h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">{agency.description}</p>
            </article>

            <article className="border border-border p-6">
              <h2 className="font-display text-3xl">Portfolio</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {agency.portfolio.map((item) => (
                  <li key={item} className="border-b border-border pb-3">{item}</li>
                ))}
              </ul>
            </article>

            <article className="border border-border p-6">
              <h2 className="font-display text-3xl">Case studies</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {agency.caseStudies.map((study) => (
                  <div key={study.title} className="border border-border p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{study.result}</p>
                    <h3 className="mt-2 font-display text-2xl">{study.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{study.summary}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="border border-border p-6">
              <h2 className="font-display text-3xl">Verified reviews</h2>
              <div className="mt-5 space-y-4">
                {agency.reviewsList.map((review) => (
                  <div key={review.id} className="border border-border p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Phone-verified · {review.company}</p>
                    <p className="mt-3 text-sm text-foreground">“{review.text}”</p>
                    <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">{review.author}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <aside className="space-y-6">
            <div className="border border-border p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Pricing tiers</p>
              <div className="mt-4 space-y-4">
                {agency.pricingTiers.map((tier) => (
                  <div key={tier.name} className="border border-border p-3">
                    <p className="font-display text-2xl">{tier.name}</p>
                    <p className="mt-1 text-sm">{tier.price}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{tier.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-border p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Team</p>
              <ul className="mt-4 space-y-3 text-sm">
                {agency.team.map((member) => (
                  <li key={member.name} className="flex items-center justify-between border-b border-border pb-2">
                    <span>{member.name}</span>
                    <span className="text-muted-foreground">{member.role}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-border p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Integrations</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {agency.integrations.map((integration) => (
                  <span key={integration} className="border border-border px-3 py-1 text-xs uppercase tracking-[0.16em]">{integration}</span>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AgencyProfile;
