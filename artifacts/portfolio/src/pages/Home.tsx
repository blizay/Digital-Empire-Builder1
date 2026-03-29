import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Briefcase, BarChart, Users, DollarSign, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/data";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";

export default function Home() {
  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative flex overflow-hidden navy-section min-h-[420px] sm:min-h-[560px] lg:min-h-[88vh]">
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-mesh.png`} 
            alt="Background" 
            className="w-full h-full object-cover opacity-60 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0d1f4e]/80 to-background"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-8 pb-10 sm:pt-14 sm:pb-14">
          <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:gap-12 items-end h-full">
            {/* Text — always left column */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="col-span-1 text-left"
            >
              <div className="inline-block px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-semibold text-[10px] sm:text-sm mb-3 sm:mb-6">
                Digital Marketing Expert
              </div>
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-display font-extrabold text-white leading-tight mb-3 sm:mb-6">
                I BUILD <span className="text-gradient">DIGITAL EMPIRES</span>
              </h1>
              <p className="hidden sm:block text-base sm:text-lg text-white/80 mb-6 sm:mb-8 leading-relaxed max-w-xl">
                I help businesses grow through data-driven marketing strategies, combining creativity with technical precision to scale your revenue.
              </p>
              <p className="block sm:hidden text-xs text-white/75 mb-4 leading-snug">
                Data-driven marketing strategies that combine creativity with technical precision.
              </p>
              
              <div className="flex flex-col items-start gap-2 sm:gap-4">
                <Button asChild size="lg" className="w-full bg-primary-gradient rounded-full text-sm sm:text-lg h-10 sm:h-14 px-5 sm:px-8 shadow-lg shadow-primary/30">
                  <Link href="/contact">Hire Me</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="hidden sm:flex w-full rounded-full text-lg h-14 px-8 bg-transparent text-white border-white/20 hover:bg-white hover:text-slate-900">
                  <Link href="/book">Book Free Consultation</Link>
                </Button>
                <Button asChild variant="outline" className="flex sm:hidden w-full rounded-full text-xs h-10 px-4 bg-transparent text-white border-white/25 hover:bg-white hover:text-slate-900">
                  <Link href="/book">Book Consultation</Link>
                </Button>
              </div>
            </motion.div>

            {/* Photo — stretches full column height from bottom to top */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="col-span-1 relative self-stretch min-h-[280px] sm:min-h-[420px]"
            >
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-primary/25 blur-3xl rounded-full pointer-events-none" />
              <img 
                src={`${import.meta.env.BASE_URL}christopher-new.png`}
                alt="Christopher B. Ayomide"
                className="absolute bottom-0 right-0 z-10 w-auto h-full max-h-[380px] sm:max-h-[520px] lg:max-h-[740px] object-contain object-bottom drop-shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-16 bg-background relative z-20 -mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { icon: <Briefcase className="text-primary" size={24}/>, value: "300+", label: "Jobs Completed" },
              { icon: <BarChart className="text-primary" size={24}/>, value: "7yrs+", label: "Experience" },
              { icon: <Users className="text-primary" size={24}/>, value: "160+", label: "Clients" },
              { icon: <DollarSign className="text-primary" size={24}/>, value: "$8M+", label: "Ads Managed" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 shadow-xl shadow-black/5 flex flex-col items-center text-center hover:-translate-y-1 transition-transform"
              >
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-display font-bold text-foreground">{stat.value}</h3>
                <p className="text-sm font-medium text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BADGES SECTION */}
      <section className="py-12 bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-8">Certified & Trusted By</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {[
              "cert-google-ads.png",
              "cert-meta.png",
              "cert-google-analytics.png",
              "cert-canva.png",
              "cert-ahrefs.png",
              "cert-yoast.png"
            ].map((cert, idx) => (
              <img 
                key={idx} 
                src={`${import.meta.env.BASE_URL}${cert}`} 
                alt="Certification Badge" 
                className="w-16 h-16 md:w-20 md:h-20 object-contain hover:scale-110 transition-transform" 
              />
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">My Arsenal of Services</h2>
            <p className="text-muted-foreground text-lg">Everything you need to dominate your market online.</p>
          </div>

          <div className="space-y-4">
            {SERVICES.map((service, i) => (
              <ServiceAccordion key={service.slug} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="py-24 navy-section relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(138,158,58,0.2),transparent_70%)]"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Ready to grow your business?</h2>
          <p className="text-xl text-white/70 mb-10">Stop leaving money on the table. Let's build a strategy that works.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg" className="h-14 px-8 rounded-full bg-primary-gradient text-lg">
              <Link href="/book">Book Free Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-14 px-8 rounded-full border-white/20 text-white bg-transparent hover:bg-white hover:text-black text-lg">
              <Link href="/contact">Contact Me</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceAccordion({ service, index }: { service: any, index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <div className="flex items-center gap-4">
          <div className="bg-primary/10 p-3 rounded-xl text-primary">
            <service.icon size={24} />
          </div>
          <h3 className="text-xl font-bold text-foreground">{service.title}</h3>
        </div>
        <ChevronDown 
          size={24} 
          className={`text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2 pl-[76px]">
              <p className="text-muted-foreground mb-6">{service.excerpt}</p>
              <Button asChild variant="outline" className="rounded-full group">
                <Link href={`/services/${service.slug}`}>
                  Learn More <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
