import { Router, type IRouter } from "express";

const router: IRouter = Router();

interface ReplyResult {
  reply: string;
  suggestedService?: string;
}

function generateReply(message: string, leadName?: string): ReplyResult {
  const msg = message.toLowerCase().trim();
  const name = leadName ? `, ${leadName}` : "";

  // ── Greetings ──────────────────────────────────────────────────────────────
  if (/^(hello|hi|hey|good\s?(morning|afternoon|evening)|start|howdy|yo)\b/.test(msg)) {
    return {
      reply: `Hello${name}! 👋 I'm Chris AI — Christopher's personal digital marketing assistant.\n\nI can help you with:\n• Learning about Christopher's services\n• Answering questions about CBAMarketing\n• Recommending the right service for your business\n• Booking a free consultation\n\nWhat can I help you with today?`,
    };
  }

  // ── About Christopher / Who is he ─────────────────────────────────────────
  if (/who (is|are)|about (christopher|chris|cba)|background|experience|years|bio|profile/.test(msg)) {
    return {
      reply: `Christopher B. Ayomide is a Digital Marketing Expert with **7+ years of proven experience**${name}.\n\n📍 Based in Ikeja, Lagos, Nigeria\n📞 +2348166032291\n\n🏆 Achievements:\n• 300+ jobs successfully completed\n• 160+ clients served across multiple industries\n• $8,000,000+ in total ad spend managed\n• Google, Meta, Google Analytics & Canva Certified\n\nHe specialises in full-stack digital marketing — from paid ads and SEO to AI automation and web development.`,
    };
  }

  // ── CBAMarketing / Website ─────────────────────────────────────────────────
  if (/cbamarketing|this (site|website)|what (is|does) this/.test(msg)) {
    return {
      reply: `CBAMarketing is Christopher B. Ayomide's personal digital marketing brand${name}. 🚀\n\nThis website is your gateway to:\n• Exploring his full range of digital marketing services\n• Booking a free 30-minute strategy consultation\n• Viewing his portfolio of real client results\n• Reaching him directly via WhatsApp or phone\n\nWhat would you like to explore?`,
    };
  }

  // ── Portfolio / Past Work ──────────────────────────────────────────────────
  if (/portfolio|past (work|projects?|clients?)|howtub|klevademy|sites? (worked|built|developed)/.test(msg)) {
    return {
      reply: `Great question${name}! Here are two featured projects from Christopher's portfolio:\n\n🌐 **HowTub.com** — Finance Educational Blog\nA platform teaching people how to earn, manage & grow their money online and offline. Christopher handled full website development, SEO content writing, paid ad campaigns and social media management.\n\n🎓 **Klevademy.com** — Online Tech Academy\nAn e-learning platform for Construction & Engineering courses with live online classes. Services included website development, course page copywriting, targeted Google & LinkedIn ads, and social media oversight.\n\nVisit the Portfolio page for full details and results! 🏆`,
    };
  }

  // ── HowTub specifically ────────────────────────────────────────────────────
  if (/howtub/.test(msg)) {
    return {
      reply: `HowTub.com is a Finance Educational Blog${name} — a platform dedicated to teaching individuals how to earn, manage and grow their financial income both online and offline.\n\n**Christopher's role:**\n• 🌐 Developed the full website\n• ✍️ Wrote SEO-optimised finance articles & blog content\n• 📢 Ran PPC ad campaigns to grow traffic\n• 📱 Audited and managed all social media channels\n\n**Result:** Organic traffic grew by 200%+ in under 6 months!`,
    };
  }

  // ── Klevademy specifically ─────────────────────────────────────────────────
  if (/klevademy/.test(msg)) {
    return {
      reply: `Klevademy.com is an Online Tech Academy${name} for professional education in Construction and Engineering. Students can take structured online classes and earn certifications.\n\n**Christopher's role:**\n• 🌐 Built the full LMS-integrated web platform\n• ✍️ Wrote course descriptions and landing page copy\n• 📢 Ran targeted Google Ads & LinkedIn campaigns\n• 📱 Managed social media strategy to build EdTech authority\n\n**Result:** 500+ student enrolments in the first 3 months after launch!`,
    };
  }

  // ── All Services ───────────────────────────────────────────────────────────
  if (/all services?|what (do you|can you|services?)|list (of )?services?|what (do you|does christopher) offer/.test(msg)) {
    return {
      reply: `Christopher offers a complete suite of digital marketing services${name}:\n\n🤖 **AI Automation** — Automate workflows & save time\n💰 **PPC Advertising** — Google, Meta & LinkedIn ads\n🔍 **SEO** — Dominate search rankings organically\n📱 **Social Media Marketing** — Build your brand & community\n✍️ **Content Marketing** — Articles, blogs & copywriting\n📧 **Email Marketing** — Automated sequences & newsletters\n🌐 **Website Development** — Fast, beautiful, converting sites\n🎯 **Landing Pages & Funnels** — High-converting lead pages\n📢 **Lead Generation** — Fill your sales pipeline\n🎨 **Graphic Design** — Professional visual identity\n\nWhich one interests you most?`,
    };
  }

  // ── SEO ────────────────────────────────────────────────────────────────────
  if (/\bseo\b|search engine|google ranking|rank(ing)?|organic traffic|keyword/.test(msg)) {
    return {
      reply: `Christopher's **SEO service** is one of his most powerful offerings${name}! 🔍\n\n**What's included:**\n• Technical SEO audit & fixes\n• On-page optimisation (titles, meta, schema)\n• Keyword research & content strategy\n• Link building & domain authority growth\n• Monthly ranking reports\n\n**Real result:** Increased a B2B SaaS company's organic traffic by 300% in 6 months using a targeted content cluster strategy.\n\nReady to rank higher? Book a free consultation!`,
      suggestedService: "SEO (Search Engine Optimization)",
    };
  }

  // ── Social Media / SMM ────────────────────────────────────────────────────
  if (/social media|instagram|facebook|tiktok|twitter|smm|community|follower/.test(msg)) {
    return {
      reply: `Christopher's **Social Media Marketing** service builds real, engaged communities${name}! 📱\n\n**Platforms covered:** Facebook, Instagram, TikTok, LinkedIn, X (Twitter), YouTube\n\n**What you get:**\n• Content calendar & scheduling\n• Engaging post creation & design\n• Community management & replies\n• Growth hacking strategies\n• Monthly analytics reports\n\n**Real result:** Grew an Instagram account from 2k → 25k followers organically in just 4 months!\n\nWant to grow your audience? Let's talk!`,
      suggestedService: "SMM (Social Media Marketing)",
    };
  }

  // ── PPC / Ads ──────────────────────────────────────────────────────────────
  if (/\bppc\b|pay per click|google ads?|meta ads?|paid ads?|advertising|ad spend|roas|facebook ads?/.test(msg)) {
    return {
      reply: `Christopher has managed over **$8 million in total ad spend**${name} — with consistently high ROAS! 💰\n\n**PPC platforms:**\n• Google Search & Display Ads\n• Meta (Facebook & Instagram) Ads\n• LinkedIn Ads\n• YouTube Ads\n\n**Process:**\n• Campaign strategy & audience research\n• Ad creative & copywriting\n• Continuous A/B testing\n• Conversion tracking & optimisation\n\n**Real result:** Achieved 450% ROAS for an e-commerce brand on a $5,000/month budget.\n\nReady to scale with ads?`,
      suggestedService: "PPC (Pay Per Click)",
    };
  }

  // ── Email Marketing ────────────────────────────────────────────────────────
  if (/email|newsletter|mailchimp|klaviyo|automat|drip|sequence|subscriber/.test(msg)) {
    return {
      reply: `Email Marketing delivers the **highest ROI of any digital channel** — $36 for every $1 spent${name}! 📧\n\n**Christopher's email services:**\n• Welcome sequence setup\n• Abandoned cart recovery\n• Re-engagement campaigns\n• Segmented broadcast newsletters\n• Automation flows (Mailchimp, Klaviyo, ConvertKit)\n\n**Real result:** Recovered $15,000 in lost revenue in one quarter by revamping a client's abandoned cart sequence.\n\nLet's make your email list work harder!`,
      suggestedService: "Email Marketing",
    };
  }

  // ── Content Marketing ──────────────────────────────────────────────────────
  if (/content|blog|article|copywrite|storytelling|copy|whitepaper/.test(msg)) {
    return {
      reply: `Great content is the backbone of every successful digital strategy${name}! ✍️\n\n**Christopher's Content Marketing includes:**\n• Blog articles & long-form SEO content\n• Website & landing page copywriting\n• Social media caption writing\n• Video scripts & podcast outlines\n• Email newsletters\n\n**Real result:** A content cluster strategy generated 500+ qualified B2B inbound leads in 12 months.\n\nReady to build authority through content?`,
      suggestedService: "Content Marketing",
    };
  }

  // ── Website Development ────────────────────────────────────────────────────
  if (/website|web dev|web design|wordpress|wix|shopify|ecommerce|e-commerce/.test(msg)) {
    return {
      reply: `Christopher builds fast, beautiful, conversion-optimised websites${name}! 🌐\n\n**What you get:**\n• Custom responsive design (mobile-first)\n• Lightning-fast load speeds (Core Web Vitals optimised)\n• SEO-ready architecture\n• Secure & scalable codebase\n• CMS integration (WordPress, custom)\n\n**Platforms:** WordPress, Webflow, custom HTML/CSS/JS, React\n\n**Real result:** Rebuilt a corporate site — load time dropped from 6s → 1.2s, conversions up 85%.\n\nNeed a new website?`,
      suggestedService: "Website Development",
    };
  }

  // ── Landing Pages & Funnels ────────────────────────────────────────────────
  if (/landing page|funnel|optin|opt-in|lead magnet|webinar|squeeze/.test(msg)) {
    return {
      reply: `Landing pages are Christopher's secret weapon for paid traffic${name}! 🎯\n\n**Funnel types built:**\n• Lead capture / opt-in pages\n• Webinar registration funnels\n• Sales pages & VSL funnels\n• Free consultation booking pages\n• E-commerce product pages\n\n**Real result:** A webinar registration funnel achieved a 65% opt-in rate vs 30% industry average.\n\nWant a high-converting landing page?`,
      suggestedService: "Landing Pages & Funnels",
    };
  }

  // ── Lead Generation ────────────────────────────────────────────────────────
  if (/lead gen|lead generation|pipeline|prospect|outreach|cold email/.test(msg)) {
    return {
      reply: `Filling your sales pipeline with quality leads is what Christopher does best${name}! 📢\n\n**Lead gen approach:**\n• Multi-channel campaigns (Ads + Cold outreach + PR)\n• Lead magnet creation\n• Landing page + funnel design\n• CRM integration & follow-up sequences\n• Weekly lead reporting\n\n**Real result:** Delivered 300+ sales-qualified leads for a consulting firm in just 30 days.\n\nReady to grow your pipeline?`,
      suggestedService: "Promotion & Lead Generation",
    };
  }

  // ── AI Automation ──────────────────────────────────────────────────────────
  if (/\bai\b|automation|automat|chatbot|workflow|zapier|make\.com/.test(msg)) {
    return {
      reply: `AI Automation is the future — and Christopher is already here${name}! 🤖\n\n**What can be automated:**\n• Lead capture & qualification bots (like me! 😊)\n• Email & follow-up sequences\n• Social media scheduling\n• Data reporting & analytics\n• CRM updates & task creation\n• Customer support workflows\n\n**Tools used:** Zapier, Make.com, OpenAI, n8n, and custom solutions\n\n**Real result:** An AI lead bot reduced a real estate agency's response time from 4 hours → 30 seconds, boosting conversions by 42%.`,
      suggestedService: "AI Automation",
    };
  }

  // ── Graphic Design ─────────────────────────────────────────────────────────
  if (/graphic|design|logo|brand|visual|creative|banner|flyer|canva/.test(msg)) {
    return {
      reply: `Strong visuals are the difference between being scrolled past and stopped${name}! 🎨\n\n**Christopher's design services:**\n• Brand identity & logo design\n• Social media graphics & templates\n• Ad creatives (static & animated)\n• Pitch decks & presentations\n• Marketing collateral (flyers, banners)\n\n**Tools:** Canva Pro, Adobe Photoshop, Illustrator\n\n**Real result:** A complete visual rebrand led to a 40% increase in ad engagement across all social platforms.`,
      suggestedService: "Graphic Designing",
    };
  }

  // ── Pricing ────────────────────────────────────────────────────────────────
  if (/price|cost|how much|pricing|rate|fee|package|plan|budget/.test(msg)) {
    return {
      reply: `Great question${name}! Pricing is tailored to your specific goals and business size — there's no one-size-fits-all.\n\n**What influences pricing:**\n• The services you need\n• Campaign scale and ad budget\n• Project complexity & timeline\n• Ongoing vs one-time engagement\n\n💡 The best way to get accurate pricing is through a **free 30-minute strategy consultation** — no obligation, just clarity.\n\nWould you like to book one now?`,
    };
  }

  // ── Booking / Schedule ─────────────────────────────────────────────────────
  if (/book|consult|appointment|schedule|meet|calendar|call|session/.test(msg)) {
    return {
      reply: `Booking is quick and easy${name}! 📅\n\n**Here's how:**\n1. Click **"Book Free Consultation"** in the nav or go to /book\n2. Pick a date that works for you\n3. Choose your preferred time slot\n4. Fill in your details\n5. Done! You'll receive a confirmation\n\n**What to expect:** A focused 30-minute strategy call with Christopher himself — no sales pressure, pure value.\n\nShall I help you navigate there?`,
    };
  }

  // ── Contact / Location / Phone ─────────────────────────────────────────────
  if (/contact|phone|whatsapp|call|location|where|nigeria|lagos|ikeja/.test(msg)) {
    return {
      reply: `Here's how to reach Christopher${name}:\n\n📞 **Phone / WhatsApp:** +2348166032291\n📍 **Location:** Ikeja, Lagos, Nigeria\n🌐 **Website:** CBAMarketing\n\n**Quickest way to reach him:**\nTap the WhatsApp button at the bottom of the Contact page — he typically responds within a few hours!\n\nOr book a free consultation for a scheduled strategy call.`,
    };
  }

  // ── Certifications ─────────────────────────────────────────────────────────
  if (/certif|qualified|credential|google|meta certified|canva|ahrefs|yoast/.test(msg)) {
    return {
      reply: `Christopher holds multiple industry certifications${name}, proving his expertise is both practical and officially recognised:\n\n✅ **Google Ads Certified** — Paid search & display advertising\n✅ **Google Analytics Certified** — Data analysis & conversion tracking\n✅ **Meta Certified** — Facebook & Instagram advertising\n✅ **Canva Verified Expert** — Graphic design & visual content\n✅ **Ahrefs Certified** — SEO tools & strategy\n✅ **Yoast SEO Certified** — WordPress SEO optimisation\n✅ **Yelp Advertising Partner** — Local business advertising\n\n7+ years of real-world experience backs every certificate!`,
    };
  }

  // ── Testimonials / Results / Reviews ──────────────────────────────────────
  if (/result|testimon|review|case study|proof|success|client said/.test(msg)) {
    return {
      reply: `Here are some standout results Christopher has delivered${name}:\n\n📈 **SEO:** 300% organic traffic growth for a B2B SaaS company in 6 months\n💰 **PPC:** 450% ROAS on a $5K/month e-commerce ad budget\n📱 **SMM:** 2k → 25k Instagram followers organically in 4 months\n📧 **Email:** $15,000 recovered revenue from an abandoned cart sequence\n🌐 **Web Dev:** Page load 6s → 1.2s, conversion rate +85%\n🤖 **AI Bot:** Lead response time 4hrs → 30 seconds, +42% conversions\n🎯 **Funnels:** 65% webinar opt-in rate vs 30% industry average\n📢 **Lead Gen:** 300+ sales-qualified leads in 30 days\n\nView portfolio projects at /portfolio for more details!`,
    };
  }

  // ── Thanks / Goodbye ───────────────────────────────────────────────────────
  if (/thank|thanks|bye|goodbye|see you|that's all|no more/.test(msg)) {
    return {
      reply: `You're welcome${name}! 😊 It was great chatting with you.\n\nDon't hesitate to come back if you have more questions. Christopher is always ready to help your business grow!\n\n📞 +2348166032291 (WhatsApp available)\n\nHave a great day! 🌟`,
    };
  }

  // ── Default fallback ───────────────────────────────────────────────────────
  return {
    reply: `Thanks for reaching out${name}! 😊\n\nI'm Chris AI — here to help you learn about Christopher's digital marketing services, past work, and how he can help your business grow.\n\nYou can ask me about:\n• 🔍 SEO, PPC, Social Media, Email Marketing\n• 🌐 Website Development & Landing Pages\n• 🤖 AI Automation & Lead Generation\n• 📁 Portfolio projects (HowTub.com, Klevademy.com)\n• 📅 Booking a free consultation\n• 💰 Pricing & packages\n\nWhat would you like to know?`,
  };
}

router.post("/chat", (req, res) => {
  try {
    const { message, leadName, leadEmail, leadBusinessType } = req.body;
    if (!message) {
      res.status(400).json({ reply: "Please send a message." });
      return;
    }

    const { reply, suggestedService } = generateReply(message, leadName);
    const capturedLead = !!(leadName && leadEmail);

    res.json({ reply, suggestedService, capturedLead });
  } catch (err) {
    req.log.error({ err }, "Chat error");
    res.status(500).json({
      reply:
        "Sorry, I had a technical hiccup! Please try again or contact Christopher directly at +2348166032291.",
    });
  }
});

export default router;
