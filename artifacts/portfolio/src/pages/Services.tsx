import { motion } from "framer-motion";
import { Link } from "wouter";
import { SERVICES } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export default function Services() {
  return (
    <div className="pt-12 pb-24 bg-muted/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-foreground mb-6"
          >
            Digital Marketing Solutions
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            End-to-end digital growth strategies tailored for modern businesses. From AI automation to high-converting funnels, we've got you covered.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link href={`/services/${service.slug}`}>
                <div className="h-full bg-card hover:bg-accent border border-border p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col">
                  <div className="bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <service.icon size={28} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 flex-1">{service.excerpt}</p>
                  
                  <div className="flex items-center text-primary font-semibold mt-auto group-hover:translate-x-2 transition-transform">
                    Learn more <ArrowRight size={18} className="ml-2" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
