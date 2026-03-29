import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Clock, Tag, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { BLOG_POSTS, BLOG_CATEGORIES, type BlogPost } from "@/lib/blogData";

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
    <span className={`text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full ${colors[category] ?? "bg-primary/10 text-primary"}`}>
      {category}
    </span>
  );
}

function PostCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  if (featured) {
    return (
      <Link href={`/blog/${post.slug}`}>
        <motion.div
          whileHover={{ y: -4 }}
          className="group relative bg-card rounded-3xl overflow-hidden border border-border shadow-xl cursor-pointer h-full"
        >
          <div className="relative h-64 sm:h-80 overflow-hidden">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
            <div className="absolute top-4 left-4">
              <CategoryBadge category={post.category} />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">
                {post.title}
              </h2>
              <p className="text-white/70 text-sm line-clamp-2 mb-3">{post.excerpt}</p>
              <div className="flex items-center gap-3 text-white/60 text-xs">
                <span className="flex items-center gap-1"><Clock size={12} />{post.readTime}</span>
                <span>·</span>
                <span>{new Date(post.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${post.slug}`}>
      <motion.div
        whileHover={{ y: -3 }}
        className="group bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col h-full"
      >
        <div className="relative h-44 overflow-hidden flex-shrink-0">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3">
            <CategoryBadge category={post.category} />
          </div>
        </div>
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-display font-bold text-base leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {post.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2 flex-1 mb-4">{post.excerpt}</p>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Clock size={11} />{post.readTime}</span>
            <span className="flex items-center gap-1 text-primary font-semibold group-hover:gap-2 transition-all">
              Read <ArrowRight size={12} />
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [carouselIndex, setCarouselIndex] = useState(0);

  const featured = BLOG_POSTS.slice(0, 3);
  const filteredPosts = activeCategory === "All"
    ? BLOG_POSTS
    : BLOG_POSTS.filter(p => p.category === activeCategory);

  const prevSlide = () => setCarouselIndex(i => (i - 1 + featured.length) % featured.length);
  const nextSlide = () => setCarouselIndex(i => (i + 1) % featured.length);

  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="navy-section py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(138,158,58,0.18),transparent_60%)]" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-block px-4 py-1.5 rounded-full border border-primary/40 bg-primary/15 text-primary font-semibold text-sm mb-5">
              Insights & Strategies
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white mb-5">
              The <span className="text-gradient">Marketing Blog</span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Real strategies. Proven frameworks. Zero fluff. Written by a practitioner who actually implements these tactics every day.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Carousel */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-16 relative z-10">
        <div className="relative">
          <div className="overflow-hidden rounded-3xl">
            <motion.div
              key={carouselIndex}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
              className="h-full"
            >
              <PostCard post={featured[carouselIndex]} featured />
            </motion.div>
          </div>
          {/* Carousel Controls */}
          <button
            onClick={prevSlide}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2.5 rounded-full backdrop-blur-sm transition-all z-10"
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2.5 rounded-full backdrop-blur-sm transition-all z-10"
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>
          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {featured.map((_, i) => (
              <button
                key={i}
                onClick={() => setCarouselIndex(i)}
                className={`h-1.5 rounded-full transition-all ${i === carouselIndex ? "w-6 bg-primary" : "w-1.5 bg-white/50"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <Tag size={16} className="text-muted-foreground flex-shrink-0" />
          {BLOG_CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Grid */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
            >
              <PostCard post={post} />
            </motion.div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-2xl mb-2">✍️</p>
            <p>No posts in this category yet. Check back soon!</p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-4 mt-20">
        <div className="bg-card border border-border rounded-3xl p-10 shadow-lg text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-3">Want these strategies applied to your business?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Reading is one thing. Implementation is another. Let's turn these insights into real results for your brand.
          </p>
          <Link href="/book">
            <span className="inline-block bg-primary-gradient text-white font-bold px-8 py-3.5 rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-primary/30">
              Book a Free Consultation
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
