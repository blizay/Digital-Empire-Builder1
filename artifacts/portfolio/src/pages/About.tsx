import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Target, Award, Zap, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Hero */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full"></div>
            <div className="relative rounded-3xl overflow-hidden border border-border shadow-2xl">
              <img 
                src={`${import.meta.env.BASE_URL}christopher.png`}
                alt="Christopher Ayomide"
                className="w-full h-auto object-cover bg-slate-100 dark:bg-slate-800"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Hi, I'm Christopher B. Ayomide
            </h1>
            <p className="text-xl text-primary font-medium">
              Digital Marketing Expert based in Ikeja, Lagos
            </p>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                For over 7 years, I've been helping brands navigate the complex digital landscape. My approach isn't just about getting clicks—it's about building scalable systems that convert attention into revenue.
              </p>
              <p>
                Whether it's managing high-stakes PPC budgets, ranking websites #1 on Google, or implementing cutting-edge AI automation, I blend creativity with hard data to deliver measurable results.
              </p>
              <p>
                I've successfully partnered with over 160 clients globally, managing over $8M+ in ad spend across various platforms.
              </p>
            </div>
            
            <div className="pt-4 flex gap-4">
              <Button asChild size="lg" className="rounded-full bg-primary-gradient px-8">
                <Link href="/contact">Work With Me</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-8">
                <Link href="/services">View Services</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Core Values / Approach */}
        <div className="mb-20">
          <h2 className="text-3xl font-display font-bold text-center mb-12">My Approach</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Data-Driven Strategy",
                desc: "No guesswork. Every campaign is backed by hard data, deep analytics, and rigorous A/B testing."
              },
              {
                icon: Zap,
                title: "Agile Execution",
                desc: "The digital world moves fast. I adapt campaigns in real-time to capitalize on emerging trends and algorithm shifts."
              },
              {
                icon: Award,
                title: "ROI Obsessed",
                desc: "Traffic is vanity, revenue is sanity. My ultimate metric for success is your return on investment."
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card p-8 rounded-2xl border border-border shadow-sm text-center"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon size={32} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
