import { Link } from "react-router-dom";
import { topStories } from "@/data/agencies";

const SuccessStories = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-muted-foreground">Success stories</p>
            <h2 className="mt-2 font-display text-4xl text-foreground">Startup wins powered by Syncial</h2>
          </div>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-sm leading-6 text-muted-foreground">Shortlisted agencies, creator-ready teams, and faster launches for modern startups and influencers.</p>
            <Link to="/blog" className="text-xs uppercase tracking-[0.24em] text-muted-foreground hover:text-foreground">Read all →</Link>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {topStories.map((story) => (
            <article key={story.title} className="border border-border bg-card p-6">
              <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Case note</p>
              <h3 className="mt-4 font-display text-3xl text-foreground">{story.title}</h3>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">{story.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
