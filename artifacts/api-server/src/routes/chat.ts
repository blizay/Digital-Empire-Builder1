import { Router, type IRouter } from "express";

const router: IRouter = Router();

const SERVICES = [
  "AI Automation", "PPC (Pay Per Click)", "SEO (Search Engine Optimization)",
  "SMM (Social Media Marketing)", "Content Marketing", "Email Marketing",
  "Website Development", "Landing Pages & Funnels", "Promotion & Lead Generation",
  "Graphic Designing"
];

function generateReply(message: string, leadName?: string): { reply: string; suggestedService?: string } {
  const msg = message.toLowerCase();
  const name = leadName ? `, ${leadName}` : "";

  if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey") || msg.includes("start")) {
    return {
      reply: `Hello${name}! 👋 I'm Chris AI, Christopher's digital marketing assistant. I'm here to help you understand our services and find the best solution for your business. What brings you here today — are you looking to grow your online presence, generate more leads, or something else?`
    };
  }

  if (msg.includes("seo") || msg.includes("search engine") || msg.includes("google ranking") || msg.includes("rank")) {
    return {
      reply: `Great question${name}! Christopher specializes in **SEO (Search Engine Optimization)** — helping businesses rank higher on Google and drive organic traffic. With 7+ years of experience, he's helped 160+ clients achieve top rankings. Would you like to book a free consultation to discuss your SEO strategy?`,
      suggestedService: "SEO (Search Engine Optimization)"
    };
  }

  if (msg.includes("social media") || msg.includes("facebook") || msg.includes("instagram") || msg.includes("smm")) {
    return {
      reply: `Social Media Marketing is one of Christopher's core strengths${name}! He manages and grows brand presence across Facebook, Instagram, TikTok, LinkedIn and more. Ready to take your social media to the next level? Book a free consultation!`,
      suggestedService: "SMM (Social Media Marketing)"
    };
  }

  if (msg.includes("ppc") || msg.includes("ads") || msg.includes("google ads") || msg.includes("paid") || msg.includes("advertising")) {
    return {
      reply: `Christopher has managed over **$8,000K+ in ad spend${name}**! His PPC expertise covers Google Ads, Meta Ads, and more — delivering maximum ROI for every dollar spent. Want to discuss your advertising goals? Let's book a free consultation!`,
      suggestedService: "PPC (Pay Per Click)"
    };
  }

  if (msg.includes("website") || msg.includes("web dev") || msg.includes("landing page") || msg.includes("funnel")) {
    return {
      reply: `Christopher builds high-converting websites and landing pages${name}! From beautiful designs to optimized sales funnels, every site is built to turn visitors into clients. Shall we discuss your project? Book a free consultation!`,
      suggestedService: "Website Development"
    };
  }

  if (msg.includes("email") || msg.includes("newsletter") || msg.includes("email marketing")) {
    return {
      reply: `Email Marketing delivers the highest ROI of any digital channel${name}! Christopher creates automated email sequences that nurture leads and convert them into paying customers. Interested? Let's book a free strategy call!`,
      suggestedService: "Email Marketing"
    };
  }

  if (msg.includes("ai") || msg.includes("automation") || msg.includes("automate")) {
    return {
      reply: `AI Automation is the future of business${name}! Christopher helps businesses automate repetitive tasks, chatbots, lead nurturing, and marketing workflows using the latest AI tools. Ready to scale with AI? Book a free consultation!`,
      suggestedService: "AI Automation"
    };
  }

  if (msg.includes("content") || msg.includes("blog") || msg.includes("copywriting")) {
    return {
      reply: `Great content builds authority and trust${name}! Christopher's Content Marketing service covers blog posts, video scripts, social content, and more — all optimized for SEO and engagement. Let's discuss your content strategy!`,
      suggestedService: "Content Marketing"
    };
  }

  if (msg.includes("price") || msg.includes("cost") || msg.includes("how much") || msg.includes("pricing") || msg.includes("rates")) {
    return {
      reply: `Pricing depends on your specific needs and goals${name}. Christopher offers custom packages tailored to your business. The best way to get accurate pricing is through a **free 30-minute consultation** where he'll understand your goals and recommend the right solution. Book yours now!`
    };
  }

  if (msg.includes("book") || msg.includes("consult") || msg.includes("appointment") || msg.includes("schedule") || msg.includes("meet")) {
    return {
      reply: `Booking a free consultation is easy${name}! Just click the "Book Free Consultation" button at the top of the page. Christopher offers flexible time slots and will personally review your business goals. It's 100% free with no obligation!`
    };
  }

  if (msg.includes("experience") || msg.includes("how long") || msg.includes("background") || msg.includes("who is")) {
    return {
      reply: `Christopher B. Ayomide is a Digital Marketing Expert with **7+ years of experience**${name}. Based in Ikeja, Lagos Nigeria, he has worked with **160+ clients** across various industries, managing over $8,000K+ in ad spend. He's Google, Meta, and Canva certified — truly an expert in his field!`
    };
  }

  if (msg.includes("contact") || msg.includes("phone") || msg.includes("whatsapp") || msg.includes("call")) {
    return {
      reply: `You can reach Christopher directly${name}:\n📞 **Phone/WhatsApp:** +2348166032291\n📧 Or fill the contact form on this page!\n\nHe typically responds within a few hours. You can also book a free consultation for a scheduled call.`
    };
  }

  if (msg.includes("service") || msg.includes("what do you") || msg.includes("offer") || msg.includes("help")) {
    return {
      reply: `Christopher offers a full suite of digital marketing services${name}:\n\n• 🤖 AI Automation\n• 💰 PPC Advertising\n• 🔍 SEO\n• 📱 Social Media Marketing\n• ✍️ Content Marketing\n• 📧 Email Marketing\n• 🌐 Website Development\n• 🎯 Landing Pages & Funnels\n• 📈 Lead Generation\n• 🎨 Graphic Design\n\nWhich area interests you most?`
    };
  }

  return {
    reply: `Thanks for reaching out${name}! 😊 Christopher B. Ayomide is a Digital Marketing Expert with 7+ years of experience helping businesses grow online. Whether you need SEO, social media management, paid ads, or a complete digital strategy — he's got you covered. \n\nWhat specific challenge is your business facing? Or would you like to book a **free consultation** to discuss your goals?`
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
    res.status(500).json({ reply: "Sorry, I had a technical issue. Please try again or contact Christopher directly at +2348166032291." });
  }
});

export default router;
