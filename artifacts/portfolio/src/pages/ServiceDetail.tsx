import { useParams, Link } from "wouter";
import { SERVICES } from "@/lib/data";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import NotFound from "./not-found";

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find(s => s.slug === slug);

  if (!service) return <NotFound />;

  return (
    <div className="bg-background">
      {/* Service Hero */}
      <section className="relative py-20 lg:py-32 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-slate-950 to-slate-950"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <Link href="/services" className="inline-flex items-center text-slate-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft size={16} className="mr-2" /> Back to Services
          </Link>
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-20 h-20 bg-primary/20 rounded-3xl flex items-center justify-center mx-auto mb-8 text-primary"
          >
            <service.icon size={40} />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
          >
            {service.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-300 leading-relaxed"
          >
            {service.excerpt}
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-16">
            
            {/* Benefits */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-3xl font-display font-bold mb-8">What you get</h2>
              <ul className="space-y-4">
                {service.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="text-primary mt-1 shrink-0 mr-4" size={24} />
                    <span className="text-lg text-foreground/80">{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Case Study */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-muted p-8 rounded-3xl border border-border"
            >
              <div className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Real Results</div>
              <h2 className="text-2xl font-bold mb-4">Case Breakdown</h2>
              <p className="text-muted-foreground leading-relaxed text-lg italic">
                "{service.caseStudy}"
              </p>
            </motion.div>
            
          </div>
          
          {/* Bottom CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-20 text-center bg-primary/5 border border-primary/20 rounded-3xl p-12"
          >
            <h2 className="text-3xl font-bold mb-4">Ready to scale with {service.title}?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Schedule a free consultation to discuss your specific needs and see if we're a good fit.
            </p>
            <Button asChild size="lg" className="rounded-full bg-primary-gradient px-10 h-14 text-lg">
              <Link href={`/book?service=${service.slug}`}>Book Free Consultation</Link>
            </Button>
          </motion.div>

        </div>
      </section>
    </div>
  );
}
