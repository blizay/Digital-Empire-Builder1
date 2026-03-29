import { Router, type IRouter } from "express";
import { db, blogPostsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

const ADMIN_KEY = process.env["ADMIN_KEY"] || "CBAAdmin2024";

function isAdmin(req: any): boolean {
  return req.headers["x-admin-key"] === ADMIN_KEY;
}

const SEED_POSTS = [
  {
    title: "5 Proven SEO Strategies That Doubled Our Client's Organic Traffic in 6 Months",
    slug: "seo-strategies-double-traffic",
    excerpt: "Discover the exact SEO playbook that took a client from 3,000 to over 9,000 monthly organic visitors — without a single paid ad.",
    coverImage: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&h=450&fit=crop&q=80",
    category: "SEO",
    author: "Christopher B. Ayomide",
    readTime: "8 min read",
    published: true,
    content: "Full SEO article content here.",
  },
  {
    title: "How to Run Google Ads That Actually Convert (Without Wasting Your Budget)",
    slug: "google-ads-that-convert",
    excerpt: "Most businesses waste 60-70% of their Google Ads budget. Here's the exact framework I use to achieve 400%+ ROAS consistently.",
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop&q=80",
    category: "PPC",
    author: "Christopher B. Ayomide",
    readTime: "7 min read",
    published: true,
    content: "Full PPC article content here.",
  },
  {
    title: "Social Media Marketing in 2025: What's Actually Working Right Now",
    slug: "social-media-marketing-2025",
    excerpt: "The platforms and tactics that dominated in 2022 are dead. Here's what's actually driving engagement, followers, and sales in 2025.",
    coverImage: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=450&fit=crop&q=80",
    category: "Social Media",
    author: "Christopher B. Ayomide",
    readTime: "6 min read",
    published: true,
    content: "Full Social Media article content here.",
  },
  {
    title: "Email Marketing Mastery: Build Sequences That Generate Revenue on Autopilot",
    slug: "email-marketing-sequences",
    excerpt: "Email delivers $42 for every $1 spent. Here's how to build automated sequences that nurture, convert, and retain customers while you sleep.",
    coverImage: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=800&h=450&fit=crop&q=80",
    category: "Email Marketing",
    author: "Christopher B. Ayomide",
    readTime: "9 min read",
    published: true,
    content: "Full Email Marketing article content here.",
  },
  {
    title: "AI in Digital Marketing: Game-Changing Tools Every Business Should Know",
    slug: "ai-digital-marketing-tools",
    excerpt: "AI is no longer a futuristic concept — it's a competitive advantage available today. Here are the tools transforming how I market businesses.",
    coverImage: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&h=450&fit=crop&q=80",
    category: "AI & Automation",
    author: "Christopher B. Ayomide",
    readTime: "7 min read",
    published: true,
    content: "Full AI article content here.",
  },
  {
    title: "Content Marketing ROI: How to Measure What Actually Matters",
    slug: "content-marketing-roi",
    excerpt: "Most businesses can't measure content marketing ROI — so they either underinvest or abandon it entirely. Here's how to track the metrics that prove its value.",
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop&q=80",
    category: "Content Marketing",
    author: "Christopher B. Ayomide",
    readTime: "6 min read",
    published: true,
    content: "Full Content Marketing article content here.",
  },
];

router.get("/blog", async (req, res) => {
  try {
    const posts = await db
      .select()
      .from(blogPostsTable)
      .where(eq(blogPostsTable.published, true))
      .orderBy(desc(blogPostsTable.createdAt));
    res.json({ posts });
  } catch (err) {
    req.log.error({ err }, "Blog list error");
    res.status(500).json({ error: "Failed to fetch blog posts" });
  }
});

router.get("/blog/:slug", async (req, res) => {
  try {
    const { slug } = req.params;
    const [post] = await db
      .select()
      .from(blogPostsTable)
      .where(eq(blogPostsTable.slug, slug));
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json({ post });
  } catch (err) {
    req.log.error({ err }, "Blog post fetch error");
    res.status(500).json({ error: "Failed to fetch post" });
  }
});

router.post("/blog", async (req, res) => {
  if (!isAdmin(req)) return res.status(401).json({ error: "Unauthorized" });
  try {
    const { title, slug, excerpt, content, coverImage, category, readTime, published } = req.body;
    if (!title || !slug || !excerpt || !content || !category) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const [post] = await db
      .insert(blogPostsTable)
      .values({ title, slug, excerpt, content, coverImage, category, readTime: readTime || "5 min read", published: published ?? true, author: "Christopher B. Ayomide" })
      .returning();
    res.json({ post });
  } catch (err) {
    req.log.error({ err }, "Blog create error");
    res.status(500).json({ error: "Failed to create post" });
  }
});

router.put("/blog/:id", async (req, res) => {
  if (!isAdmin(req)) return res.status(401).json({ error: "Unauthorized" });
  try {
    const id = Number(req.params.id);
    const updates = req.body;
    const [post] = await db
      .update(blogPostsTable)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(blogPostsTable.id, id))
      .returning();
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json({ post });
  } catch (err) {
    req.log.error({ err }, "Blog update error");
    res.status(500).json({ error: "Failed to update post" });
  }
});

router.delete("/blog/:id", async (req, res) => {
  if (!isAdmin(req)) return res.status(401).json({ error: "Unauthorized" });
  try {
    const id = Number(req.params.id);
    await db.delete(blogPostsTable).where(eq(blogPostsTable.id, id));
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Blog delete error");
    res.status(500).json({ error: "Failed to delete post" });
  }
});

router.post("/blog/seed", async (req, res) => {
  if (!isAdmin(req)) return res.status(401).json({ error: "Unauthorized" });
  try {
    const existing = await db.select().from(blogPostsTable);
    if (existing.length > 0) {
      return res.json({ message: "Already seeded", count: existing.length });
    }
    await db.insert(blogPostsTable).values(SEED_POSTS);
    res.json({ message: "Seeded successfully", count: SEED_POSTS.length });
  } catch (err) {
    req.log.error({ err }, "Blog seed error");
    res.status(500).json({ error: "Failed to seed posts" });
  }
});

export default router;
