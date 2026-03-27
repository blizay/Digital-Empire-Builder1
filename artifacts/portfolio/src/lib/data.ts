import {
  Bot,
  MousePointerClick,
  Search,
  Share2,
  PenTool,
  Mail,
  Globe,
  LayoutTemplate,
  Megaphone,
  Palette
} from "lucide-react";

export const SERVICES = [
  {
    id: 1,
    slug: "ai-automation",
    title: "AI Automation",
    excerpt: "Automate repetitive tasks and supercharge your workflows using advanced AI.",
    icon: Bot,
    benefits: [
      "Reduce operational costs and manual labor",
      "24/7 consistent execution of complex tasks",
      "Eliminate human error in data processing",
      "Scale operations effortlessly"
    ],
    caseStudy: "Helped a local real estate agency implement an AI-driven lead qualification bot, reducing response time from 4 hours to 30 seconds and increasing lead conversion by 42%."
  },
  {
    id: 2,
    slug: "ppc",
    title: "PPC (Pay Per Click)",
    excerpt: "High-converting ad campaigns across Google, Meta, and LinkedIn.",
    icon: MousePointerClick,
    benefits: [
      "Immediate traffic and visibility",
      "Highly targeted audience segmentation",
      "Measurable ROI and granular tracking",
      "A/B testing for continuous optimization"
    ],
    caseStudy: "Managed a $5,000 monthly ad spend for an e-commerce brand, achieving a 450% Return on Ad Spend (ROAS) within the first 60 days."
  },
  {
    id: 3,
    slug: "seo",
    title: "SEO (Search Engine Optimization)",
    excerpt: "Dominate search results and drive organic traffic that converts.",
    icon: Search,
    benefits: [
      "Long-term, sustainable organic traffic",
      "Higher domain authority and trust",
      "Targeted intent-driven keyword rankings",
      "Technical, On-page, and Off-page optimization"
    ],
    caseStudy: "Increased a B2B SaaS company's organic traffic by 300% over 6 months by executing a targeted content cluster and technical SEO overhaul."
  },
  {
    id: 4,
    slug: "smm",
    title: "SMM (Social Media Marketing)",
    excerpt: "Build a loyal community and elevate your brand presence online.",
    icon: Share2,
    benefits: [
      "Direct engagement with your target audience",
      "Brand loyalty and authority building",
      "Viral potential and content shareability",
      "Customer feedback loop"
    ],
    caseStudy: "Grew an Instagram account from 2k to 25k followers organically in 4 months using viral reel frameworks and community management."
  },
  {
    id: 5,
    slug: "content-marketing",
    title: "Content Marketing",
    excerpt: "Compelling storytelling that educates, engages, and converts.",
    icon: PenTool,
    benefits: [
      "Establishes industry authority",
      "Fuels your SEO and Social Media engines",
      "Builds trust before the sale",
      "High reusability across platforms"
    ],
    caseStudy: "Developed a comprehensive blog and whitepaper strategy that generated 500+ qualified inbound B2B leads over 12 months."
  },
  {
    id: 6,
    slug: "email-marketing",
    title: "Email Marketing",
    excerpt: "Automated sequences and newsletters that turn subscribers into buyers.",
    icon: Mail,
    benefits: [
      "Highest ROI of any marketing channel",
      "Direct access to your audience's inbox",
      "Personalized, segmented messaging",
      "Automated sales funnels (abandoned cart, welcome)"
    ],
    caseStudy: "Revamped a client's abandoned cart sequence, recovering $15,000 in lost revenue in the first quarter of implementation."
  },
  {
    id: 7,
    slug: "website-development",
    title: "Website Development",
    excerpt: "Fast, responsive, and conversion-optimized web platforms.",
    icon: Globe,
    benefits: [
      "Lightning-fast load times",
      "Mobile-first responsive design",
      "Optimized for conversions and SEO",
      "Secure and scalable architecture"
    ],
    caseStudy: "Rebuilt a sluggish corporate website, dropping load times from 6s to 1.2s and boosting conversion rates by 85%."
  },
  {
    id: 8,
    slug: "landing-pages",
    title: "Landing Pages & Funnels",
    excerpt: "High-converting single pages designed to capture leads effectively.",
    icon: LayoutTemplate,
    benefits: [
      "Hyper-focused on a single Call-to-Action",
      "Eliminates distractions and navigation leaks",
      "Perfect for paid ad campaigns",
      "Extensive A/B testing capabilities"
    ],
    caseStudy: "Designed a webinar registration funnel that achieved a 65% opt-in rate, outperforming the industry average of 30%."
  },
  {
    id: 9,
    slug: "promotion-lead-gen",
    title: "Promotion & Lead Generation",
    excerpt: "Aggressive multi-channel campaigns to fill your sales pipeline.",
    icon: Megaphone,
    benefits: [
      "Consistent flow of qualified prospects",
      "Omnichannel approach (Ads, Cold Outreach, PR)",
      "Predictable revenue modeling",
      "Data-driven targeting"
    ],
    caseStudy: "Orchestrated a cross-platform lead generation campaign that delivered 300+ sales-qualified leads for a consulting firm in 30 days."
  },
  {
    id: 10,
    slug: "graphic-design",
    title: "Graphic Designing",
    excerpt: "Striking visual identities, ad creatives, and marketing collateral.",
    icon: Palette,
    benefits: [
      "Professional brand perception",
      "Higher click-through rates on ads",
      "Consistent visual identity",
      "Memorable and shareable assets"
    ],
    caseStudy: "Completely rebranded an agency's visual assets, resulting in a 40% increase in ad engagement across all social platforms."
  }
];
