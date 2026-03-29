import { useParams, Link } from "wouter";
import { SERVICES } from "@/lib/data";
import { CheckCircle2, ArrowLeft, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";
import NotFound from "./not-found";

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find(s => s.slug === slug);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!service) return <NotFound />;

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-slate-950 to-slate-950" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <Link href="/services" className="inline-flex items-center text-slate-400 hover:text-white mb-8 transition-colors text-sm">
            <ArrowLeft size={16} className="mr-2" /> Back to Services
          </Link>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-primary/20 rounded-3xl flex items-center justify-center mx-auto mb-8 text-primary">
            <service.icon size={40} />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            {service.title}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {service.excerpt}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full bg-primary-gradient px-8 h-12 text-white">
              <Link href={`/book?service=${service.slug}`}>Book Free Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-8 h-12 border-white/20 text-white hover:bg-white hover:text-slate-900">
              <Link href="/contact">Ask a Question</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Description */}
      <section className="py-16 bg-background border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <p className="text-lg text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
            {service.description}
          </p>
        </div>
      </section>

      {/* Benefits + Case Study */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <h2 className="text-3xl font-display font-bold mb-8">What You Get</h2>
              <ul className="space-y-4">
                {service.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="text-primary mt-0.5 shrink-0" size={22} />
                    <span className="text-foreground/80 leading-snug">{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <h2 className="text-3xl font-display font-bold mb-8">Real Result</h2>
              <div className="bg-card p-8 rounded-3xl border border-border shadow-sm">
                <div className="text-sm font-bold text-primary uppercase tracking-wider mb-3">Case Study</div>
                <p className="text-muted-foreground leading-relaxed text-lg italic">
                  "{service.caseStudy}"
                </p>
                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground">Ready to achieve similar results?</p>
                  <Link href="/book" className="text-primary font-semibold text-sm hover:underline">Book your free strategy call →</Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-display font-bold text-center mb-12">How It Works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative bg-card border border-border rounded-2xl p-6 text-center"
              >
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold text-sm mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                {i < service.process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16 bg-primary/5 border-y border-primary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-display font-bold text-center mb-10">What's Included</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {service.includes.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3"
              >
                <CheckCircle2 className="text-primary shrink-0" size={18} />
                <span className="text-sm font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-display font-bold text-center mb-10">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {service.faqs.map((faq, i) => (
              <div key={i} className="bg-card border border-border rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-muted/30 transition-colors"
                >
                  <span className="font-semibold text-sm sm:text-base pr-4">{faq.q}</span>
                  {openFaq === i ? <ChevronUp size={18} className="text-primary shrink-0" /> : <ChevronDown size={18} className="text-muted-foreground shrink-0" />}
                </button>
                {openFaq === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 pb-5 text-muted-foreground text-sm leading-relaxed border-t border-border pt-4"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-muted/30">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto px-4 text-center bg-card border border-primary/20 rounded-3xl p-12 shadow-lg"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to get started with {service.title}?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Schedule a free 30-minute strategy call to discuss your specific needs and see exactly how I can help you grow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full bg-primary-gradient px-10 h-14 text-lg text-white">
              <Link href={`/book?service=${service.slug}`}>Book Free Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-10 h-14 text-lg">
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
