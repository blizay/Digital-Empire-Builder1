import { motion } from "framer-motion";
import { Link, useParams } from "wouter";
import { ArrowLeft, Clock, Calendar, User, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blogData";
import NotFound from "./not-found";

function CategoryBadge({ category }: { category: string }) {
  const colors: Record<string, string> = {
    SEO: "bg-emerald-100 text-emerald-700",
    PPC: "bg-blue-100 text-blue-700",
    "Social Media": "bg-pink-100 text-pink-700",
    "Email Marketing": "bg-purple-100 text-purple-700",
    "AI & Automation": "bg-amber-100 text-amber-700",
    "Content Marketing": "bg-orange-100 text-orange-700",
  };
  return (
    <span className={`text-xs font-bold px-3 py-1 rounded-full ${colors[category] ?? "bg-primary/10 text-primary"}`}>
      {category}
    </span>
  );
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find(p => p.slug === slug);

  if (!post) return <NotFound />;

  const otherPosts = BLOG_POSTS.filter(p => p.slug !== slug).slice(0, 3);

  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="relative">
        <div className="h-64 sm:h-96 relative overflow-hidden">
          <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>
      </section>

      {/* Article */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
        {/* Back link */}
        <Link href="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary text-sm mb-6 transition-colors">
          <ArrowLeft size={16} /> Back to Blog
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-4">
            <CategoryBadge category={post.category} />
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-foreground leading-tight mb-6">
            {post.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8 pb-8 border-b border-border">
            <span className="flex items-center gap-1.5">
              <User size={14} className="text-primary" />
              {post.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={14} className="text-primary" />
              {new Date(post.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-primary" />
              {post.readTime}
            </span>
          </div>

          {/* Lead excerpt */}
          <p className="text-xl text-muted-foreground leading-relaxed mb-8 font-medium border-l-4 border-primary pl-5 italic">
            {post.excerpt}
          </p>

          {/* Content */}
          <div
            className="prose prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-foreground prose-p:text-foreground/80 prose-p:leading-relaxed prose-a:text-primary prose-strong:text-foreground prose-li:text-foreground/80 prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* CTA */}
          <div className="mt-16 bg-primary/5 border border-primary/20 rounded-3xl p-8 text-center">
            <h3 className="text-2xl font-display font-bold mb-3">Ready to implement this for your business?</h3>
            <p className="text-muted-foreground mb-6">
              Book a free consultation and let's build a strategy tailored to your goals.
            </p>
            <Link href="/book">
              <span className="inline-block bg-primary-gradient text-white font-bold px-8 py-3.5 rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-primary/30">
                Book Free Consultation
              </span>
            </Link>
          </div>
        </motion.div>
      </article>

      {/* Related Posts */}
      {otherPosts.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <h2 className="text-2xl font-display font-bold mb-8">More Articles</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {otherPosts.map(p => (
              <Link key={p.slug} href={`/blog/${p.slug}`}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="group bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="h-36 overflow-hidden">
                    <img src={p.coverImage} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <p className="font-bold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2 mb-2">{p.title}</p>
                    <span className="text-xs text-primary flex items-center gap-1 font-semibold">
                      Read <ArrowRight size={11} />
                    </span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
