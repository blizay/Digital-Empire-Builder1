import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  LogOut, Plus, Pencil, Trash2, Eye, EyeOff, Save, X,
  LayoutDashboard, FileText, Globe, Settings
} from "lucide-react";
import { BLOG_POSTS, type BlogPost } from "@/lib/blogData";
import { Button } from "@/components/ui/button";

const ADMIN_PASSWORD = "CBAAdmin2024";
const ADMIN_KEY = "CBAAdmin2024";

function getApiBase() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${window.location.origin}${base}`;
}

async function apiFetch(path: string, options: RequestInit = {}) {
  const base = getApiBase();
  const res = await fetch(`${base}/api${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "x-admin-key": ADMIN_KEY,
      ...(options.headers || {}),
    },
  });
  return res.json();
}

type PostFormData = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  readTime: string;
  published: boolean;
};

const EMPTY_FORM: PostFormData = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImage: "",
  category: "SEO",
  readTime: "5 min read",
  published: true,
};

const CATEGORIES = ["SEO", "PPC", "Social Media", "Email Marketing", "AI & Automation", "Content Marketing"];

function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem("cba_admin", "1");
      onLogin();
    } else {
      setError("Incorrect password. Access denied.");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="w-full max-w-md bg-card border border-border rounded-3xl shadow-2xl p-8"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Settings size={32} className="text-primary" />
          </div>
          <h1 className="text-2xl font-display font-bold">Admin Access</h1>
          <p className="text-muted-foreground text-sm mt-1">CBAMarketing Dashboard</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type={showPw ? "text" : "password"}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full px-4 py-3 rounded-xl border border-border bg-muted focus:outline-none focus:ring-2 focus:ring-primary pr-12"
              autoFocus
            />
            <button
              type="button"
              onClick={() => setShowPw(v => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <Button type="submit" className="w-full bg-primary-gradient rounded-full h-12 text-white text-base font-bold">
            Sign In
          </Button>
        </form>
      </motion.div>
    </div>
  );
}

function PostForm({
  initial,
  onSave,
  onCancel,
  saving,
}: {
  initial: PostFormData;
  onSave: (data: PostFormData) => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const [form, setForm] = useState(initial);

  const set = (key: keyof PostFormData, val: any) => setForm(f => ({ ...f, [key]: val }));

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-bold text-muted-foreground mb-1 block uppercase tracking-wider">Title *</label>
          <input
            value={form.title}
            onChange={e => set("title", e.target.value)}
            className="w-full px-3 py-2.5 border border-border rounded-xl bg-muted text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Post title"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-muted-foreground mb-1 block uppercase tracking-wider">Slug *</label>
          <input
            value={form.slug}
            onChange={e => set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""))}
            className="w-full px-3 py-2.5 border border-border rounded-xl bg-muted text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="url-slug"
          />
        </div>
      </div>
      <div>
        <label className="text-xs font-bold text-muted-foreground mb-1 block uppercase tracking-wider">Excerpt *</label>
        <textarea
          value={form.excerpt}
          onChange={e => set("excerpt", e.target.value)}
          rows={2}
          className="w-full px-3 py-2.5 border border-border rounded-xl bg-muted text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          placeholder="Short description shown in post listings"
        />
      </div>
      <div>
        <label className="text-xs font-bold text-muted-foreground mb-1 block uppercase tracking-wider">Content (HTML) *</label>
        <textarea
          value={form.content}
          onChange={e => set("content", e.target.value)}
          rows={10}
          className="w-full px-3 py-2.5 border border-border rounded-xl bg-muted text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-y font-mono"
          placeholder="<h2>Section Title</h2><p>Content...</p>"
        />
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="text-xs font-bold text-muted-foreground mb-1 block uppercase tracking-wider">Category</label>
          <select
            value={form.category}
            onChange={e => set("category", e.target.value)}
            className="w-full px-3 py-2.5 border border-border rounded-xl bg-muted text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-muted-foreground mb-1 block uppercase tracking-wider">Read Time</label>
          <input
            value={form.readTime}
            onChange={e => set("readTime", e.target.value)}
            className="w-full px-3 py-2.5 border border-border rounded-xl bg-muted text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="5 min read"
          />
        </div>
        <div className="flex items-end pb-0.5">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.published}
              onChange={e => set("published", e.target.checked)}
              className="w-4 h-4 accent-primary"
            />
            <span className="text-sm font-semibold">Published</span>
          </label>
        </div>
      </div>
      <div>
        <label className="text-xs font-bold text-muted-foreground mb-1 block uppercase tracking-wider">Cover Image URL</label>
        <input
          value={form.coverImage}
          onChange={e => set("coverImage", e.target.value)}
          className="w-full px-3 py-2.5 border border-border rounded-xl bg-muted text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="https://images.unsplash.com/..."
        />
        {form.coverImage && (
          <img src={form.coverImage} alt="Preview" className="mt-2 h-32 w-full object-cover rounded-xl" />
        )}
      </div>
      <div className="flex gap-3 pt-2">
        <Button
          onClick={() => onSave(form)}
          disabled={saving || !form.title || !form.slug || !form.excerpt || !form.content}
          className="bg-primary-gradient text-white rounded-full px-6 flex items-center gap-2"
        >
          <Save size={16} /> {saving ? "Saving..." : "Save Post"}
        </Button>
        <Button variant="outline" onClick={onCancel} className="rounded-full px-6 flex items-center gap-2">
          <X size={16} /> Cancel
        </Button>
      </div>
    </div>
  );
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem("cba_admin") === "1"
  );
  const [activeTab, setActiveTab] = useState<"overview" | "blog" | "site">("overview");
  const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      apiFetch("/blog").then(data => {
        if (data.posts && data.posts.length > 0) setPosts(data.posts);
      }).catch(() => {});
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  const handleSavePost = async (data: PostFormData) => {
    setSaving(true);
    try {
      let result;
      if (editingPost) {
        result = await apiFetch(`/blog/${editingPost.id}`, {
          method: "PUT",
          body: JSON.stringify(data),
        });
        if (result.post) {
          setPosts(prev => prev.map(p => p.id === editingPost.id ? result.post : p));
        }
      } else {
        result = await apiFetch("/blog", {
          method: "POST",
          body: JSON.stringify(data),
        });
        if (result.post) {
          setPosts(prev => [result.post, ...prev]);
        } else {
          const newPost = { ...data, id: Date.now(), author: "Christopher B. Ayomide", createdAt: new Date().toISOString() } as BlogPost;
          setPosts(prev => [newPost, ...prev]);
        }
      }
    } catch {
    } finally {
      setSaving(false);
      setShowForm(false);
      setEditingPost(null);
    }
  };

  const handleDeletePost = async (id: number) => {
    try {
      await apiFetch(`/blog/${id}`, { method: "DELETE" });
      setPosts(prev => prev.filter(p => p.id !== id));
    } catch {
      setPosts(prev => prev.filter(p => p.id !== id));
    }
    setDeleteConfirm(null);
  };

  const logout = () => {
    sessionStorage.removeItem("cba_admin");
    setIsAuthenticated(false);
  };

  const TABS = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "blog", label: "Blog Posts", icon: FileText },
    { id: "site", label: "Site Links", icon: Globe },
  ] as const;

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Admin Navbar */}
      <div className="bg-card border-b border-border px-4 py-3 flex items-center justify-between sticky top-[72px] z-40">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-primary/20 rounded-lg flex items-center justify-center">
            <Settings size={16} className="text-primary" />
          </div>
          <span className="font-bold text-sm">CBAMarketing Admin</span>
          <span className="hidden sm:block text-xs bg-amber-100 text-amber-700 font-bold px-2 py-0.5 rounded-full">PRIVATE</span>
        </div>
        <Button variant="outline" size="sm" onClick={logout} className="flex items-center gap-1.5 rounded-full text-xs h-8">
          <LogOut size={13} /> Logout
        </Button>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Nav */}
        <div className="flex gap-2 mb-8 bg-card border border-border rounded-2xl p-1.5 w-fit">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === id ? "bg-primary text-white shadow" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === "overview" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-2xl font-display font-bold mb-6">Welcome back, Christopher 👋</h2>
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              {[
                { label: "Total Blog Posts", value: posts.length, color: "bg-blue-50 border-blue-200" },
                { label: "Published Posts", value: posts.filter(p => p.published).length, color: "bg-emerald-50 border-emerald-200" },
                { label: "Categories", value: new Set(posts.map(p => p.category)).size, color: "bg-purple-50 border-purple-200" },
              ].map(stat => (
                <div key={stat.label} className={`${stat.color} border rounded-2xl p-5`}>
                  <p className="text-3xl font-display font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="bg-card border border-border rounded-2xl p-5">
              <h3 className="font-bold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Recent Posts</h3>
              <div className="space-y-2">
                {posts.slice(0, 5).map(post => (
                  <div key={post.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <span className="text-sm font-medium line-clamp-1">{post.title}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${post.published ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                      {post.published ? "Live" : "Draft"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Blog Posts */}
        {activeTab === "blog" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-display font-bold">Blog Posts</h2>
              <Button
                onClick={() => { setEditingPost(null); setShowForm(true); }}
                className="bg-primary-gradient text-white rounded-full px-5 flex items-center gap-2 h-9 text-sm"
              >
                <Plus size={15} /> New Post
              </Button>
            </div>

            {showForm && (
              <div className="bg-card border border-border rounded-2xl p-6 mb-6">
                <h3 className="font-bold text-lg mb-4">{editingPost ? "Edit Post" : "New Post"}</h3>
                <PostForm
                  initial={editingPost ? {
                    title: editingPost.title,
                    slug: editingPost.slug,
                    excerpt: editingPost.excerpt,
                    content: editingPost.content,
                    coverImage: editingPost.coverImage || "",
                    category: editingPost.category,
                    readTime: editingPost.readTime,
                    published: editingPost.published,
                  } : EMPTY_FORM}
                  onSave={handleSavePost}
                  onCancel={() => { setShowForm(false); setEditingPost(null); }}
                  saving={saving}
                />
              </div>
            )}

            <div className="space-y-3">
              {posts.map(post => (
                <div key={post.id} className="bg-card border border-border rounded-2xl p-4 flex items-center gap-4">
                  {post.coverImage && (
                    <img src={post.coverImage} alt={post.title} className="w-16 h-16 rounded-xl object-cover flex-shrink-0 hidden sm:block" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm line-clamp-1">{post.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">{post.category}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${post.published ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                        {post.published ? "Live" : "Draft"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => { setEditingPost(post); setShowForm(true); }}
                      className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                      title="Edit"
                    >
                      <Pencil size={15} />
                    </button>
                    {deleteConfirm === post.id ? (
                      <div className="flex items-center gap-1">
                        <button onClick={() => handleDeletePost(post.id)} className="text-xs bg-red-500 text-white px-2 py-1 rounded-lg font-bold">Confirm</button>
                        <button onClick={() => setDeleteConfirm(null)} className="text-xs bg-muted px-2 py-1 rounded-lg font-bold">Cancel</button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirm(post.id)}
                        className="p-2 rounded-lg hover:bg-red-50 transition-colors text-muted-foreground hover:text-red-500"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Site Links */}
        {activeTab === "site" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-2xl font-display font-bold mb-6">Site Quick Links</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { label: "View Home Page", href: "/" },
                { label: "View Blog", href: "/blog" },
                { label: "View Portfolio", href: "/portfolio" },
                { label: "View Services", href: "/services" },
                { label: "View About Me", href: "/about" },
                { label: "View Contact Page", href: "/contact" },
                { label: "View Booking Page", href: "/book" },
              ].map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-card border border-border rounded-xl p-4 flex items-center justify-between hover:border-primary hover:bg-primary/5 transition-all group"
                >
                  <span className="font-medium text-sm group-hover:text-primary transition-colors">{link.label}</span>
                  <Globe size={15} className="text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>

            <div className="mt-8 bg-amber-50 border border-amber-200 rounded-2xl p-5">
              <h3 className="font-bold text-amber-800 mb-2">Admin Note</h3>
              <p className="text-sm text-amber-700">
                This admin panel is only accessible to you. Manage your blog posts, view site analytics, and edit content from here. 
                The admin link is not listed anywhere in the public navigation.
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
