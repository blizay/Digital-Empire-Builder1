import { motion } from "framer-motion";
import { Link } from "wouter";
import { ExternalLink, Globe, PenTool, Megaphone, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const PORTFOLIO_PROJECTS = [
  {
    id: 1,
    name: "HowTub.com",
    url: "https://howtub.com",
    category: "Finance & Personal Finance Blog",
    description:
      "A leading Finance Educational blog dedicated to helping individuals learn how to earn, manage, and grow their financial income — both online and offline. HowTub covers personal finance strategies, investment guides, passive income ideas, budgeting tips, and wealth-building frameworks accessible to everyday readers.",
    tags: ["Finance", "Education", "Blogging", "Personal Finance"],
    color: "from-emerald-600 to-teal-700",
    accent: "#059669",
    services: [
      {
        icon: Globe,
        label: "Website Development",
        detail: "Designed and developed the full website architecture for optimal performance and readability.",
      },
      {
        icon: PenTool,
        label: "Content Writing",
        detail: "Created SEO-optimised finance articles, guides and blog posts that rank and educate readers.",
      },
      {
        icon: Megaphone,
        label: "Ad Campaigns",
        detail: "Ran targeted PPC and social media ad campaigns to grow traffic and monetisation opportunities.",
      },
      {
        icon: Share2,
        label: "Social Media Oversight",
        detail: "Audited and managed all social media channels, growing organic engagement and brand reach.",
      },
    ],
    highlight: "Grew organic traffic by 200%+ in under 6 months through a content-first SEO strategy.",
  },
  {
    id: 2,
    name: "Klevademy.com",
    url: "https://klevademy.com",
    category: "Online Tech Academy — Construction & Engineering",
    description:
      "An innovative Online Tech Academy focused on professional education in construction and engineering disciplines. Klevademy offers structured online classes, certification courses, and practical training programmes for aspiring and practising professionals seeking to advance their careers in the built environment sector.",
    tags: ["EdTech", "E-Learning", "Construction", "Engineering"],
    color: "from-blue-700 to-indigo-800",
    accent: "#1d4ed8",
    services: [
      {
        icon: Globe,
        label: "Website Development",
        detail: "Built the full LMS-integrated web platform with course listings, enrolment flows and user dashboards.",
      },
      {
        icon: PenTool,
        label: "Content Writing",
        detail: "Wrote compelling course descriptions, landing page copy and blog content targeting engineering professionals.",
      },
      {
        icon: Megaphone,
        label: "Ad Campaigns",
        detail: "Executed targeted Google Ads and LinkedIn campaigns reaching qualified students and professionals.",
      },
      {
        icon: Share2,
        label: "Social Media Oversight",
        detail: "Audited brand presence and managed ongoing social media strategy to build authority in the EdTech space.",
      },
    ],
    highlight: "Helped launch the platform successfully, driving first 500+ student enrolments in the first 3 months.",
  },
];

const SERVICE_ICONS: Record<string, string> = {
  "Website Development": "🌐",
  "Content Writing": "✍️",
  "Ad Campaigns": "📢",
  "Social Media Oversight": "📱",
};

export default function Portfolio() {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="navy-section py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(138,158,58,0.18),transparent_60%)]" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-primary/40 bg-primary/15 text-primary font-semibold text-sm mb-5">
              My Work
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white mb-5">
              Portfolio <span className="text-gradient">Showcase</span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Real projects. Real results. Here are some of the brands and platforms I've built, grown, and scaled with full-service digital marketing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {PORTFOLIO_PROJECTS.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card border border-border rounded-3xl overflow-hidden shadow-xl"
          >
            {/* Project Header Banner */}
            <div className={`bg-gradient-to-br ${project.color} p-8 md:p-10 relative overflow-hidden`}>
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-4 right-4 w-48 h-48 rounded-full bg-white blur-3xl" />
                <div className="absolute -bottom-8 -left-8 w-64 h-64 rounded-full bg-white blur-3xl" />
              </div>
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold backdrop-blur-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-1">{project.name}</h2>
                  <p className="text-white/80 text-sm font-medium">{project.category}</p>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-semibold px-5 py-2.5 rounded-full transition-all border border-white/30 whitespace-nowrap self-start sm:self-auto"
                >
                  Visit Site <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Project Body */}
            <div className="p-8 md:p-10">
              <p className="text-muted-foreground text-base leading-relaxed mb-8">
                {project.description}
              </p>

              {/* Services Rendered */}
              <h3 className="text-lg font-bold mb-4 text-foreground">Services Delivered</h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {project.services.map((svc) => (
                  <div
                    key={svc.label}
                    className="flex gap-3 p-4 rounded-2xl bg-muted/60 border border-border"
                  >
                    <div className="text-2xl leading-none mt-0.5">
                      {SERVICE_ICONS[svc.label]}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-foreground mb-1">{svc.label}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{svc.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Result Highlight */}
              <div className="flex items-start gap-3 p-4 rounded-2xl border-l-4 bg-primary/5 border-primary">
                <span className="text-2xl">🏆</span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Key Result</p>
                  <p className="text-sm font-medium text-foreground">{project.highlight}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-4 text-center pb-8">
        <div className="bg-card border border-border rounded-3xl p-10 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-3">Want results like these?</h2>
          <p className="text-muted-foreground mb-8">
            Let's talk about your project and build a strategy that delivers measurable growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-primary-gradient text-white rounded-full px-8 h-12">
              <Link href="/book">Book Free Consultation</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full px-8 h-12">
              <Link href="/contact">Get In Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
