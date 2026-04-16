import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/blog";

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-display text-5xl">Post not found</h1>
          <Link to="/blog" className="mt-6 inline-block text-sm uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground">
            ← Back to blog
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="container mx-auto max-w-3xl px-4 py-10 space-y-8">
        <Link to="/blog" className="text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground">
          ← Back to blog
        </Link>

        <img src={post.image} alt={post.title} className="w-full h-72 object-cover" />

        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span>{post.category}</span>
            <span>·</span>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="font-display text-5xl leading-tight">{post.title}</h1>
        </div>

        <article className="prose prose-neutral max-w-none text-muted-foreground text-sm leading-7">
          {post.content.split("\n\n").map((paragraph, i) => (
            <p key={i} className="mb-4">{paragraph}</p>
          ))}
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;
