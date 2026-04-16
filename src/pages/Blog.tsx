import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/blog";

const Blog = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="container mx-auto space-y-8 px-4 py-10">
        <section className="border border-border p-6">
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Insights</p>
          <h1 className="mt-2 font-display text-5xl">Blog</h1>
          <p className="mt-3 text-sm text-muted-foreground">Case studies, growth hacks, and lessons from the Syncial marketplace.</p>
        </section>

        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="group border border-border bg-card">
              <img
                src={post.image}
                alt={post.title}
                className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                loading="lazy"
              />
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  <span>{post.category}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="font-display text-2xl text-foreground">{post.title}</h2>
                <p className="text-sm text-muted-foreground">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
