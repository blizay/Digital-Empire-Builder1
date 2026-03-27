import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Chatbot from "@/components/chat/Chatbot";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans overflow-x-hidden">
      {/* Desktop & Mobile Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-border shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-2">
            <span className="font-display font-bold text-xl md:text-2xl tracking-tight text-foreground group-hover:text-primary transition-colors">
              Christopher<span className="text-primary">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === link.href ? "text-primary" : "text-foreground/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="bg-primary-gradient text-white rounded-full px-6 font-semibold shadow-lg shadow-orange-500/25">
              <Link href="/book">Book Free Consultation</Link>
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl pt-24 px-6 md:hidden"
          >
            <nav className="flex flex-col gap-6 text-center">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-2xl font-display font-semibold transition-colors ${
                    location === link.href ? "text-primary" : "text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild size="lg" className="bg-primary-gradient mt-4 rounded-full text-lg w-full">
                <Link href="/book">Book Consultation</Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 w-full pt-[72px]">{children}</main>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-16 border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
            <div className="md:col-span-2">
              <span className="font-display font-bold text-2xl tracking-tight">
                Christopher<span className="text-primary">.</span>
              </span>
              <p className="mt-4 text-slate-400 max-w-sm">
                I help businesses grow through data-driven marketing strategies, combining creativity with technical precision.
              </p>
              <div className="mt-6 flex items-center gap-4">
                <a href="tel:+2348166032291" className="bg-white/5 hover:bg-white/10 p-3 rounded-full transition-colors">
                  <Phone size={20} className="text-primary" />
                </a>
                <a href="https://wa.me/2348166032291" target="_blank" rel="noreferrer" className="bg-white/5 hover:bg-white/10 p-3 rounded-full transition-colors">
                  <MessageCircle size={20} className="text-green-500" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-3 text-slate-400">
                <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
                <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
                <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Contact Info</h4>
              <ul className="space-y-3 text-slate-400">
                <li className="flex items-center gap-2">📍 Ikeja, Lagos, Nigeria</li>
                <li className="flex items-center gap-2">📞 +234 816 603 2291</li>
              </ul>
              <Button asChild variant="outline" className="mt-6 border-white/20 hover:bg-white hover:text-black">
                <Link href="/book">Schedule a Call</Link>
              </Button>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-white/10 text-center text-slate-500 text-sm flex flex-col md:flex-row justify-between items-center pb-20 md:pb-0">
            <p>© {new Date().getFullYear()} Christopher B. Ayomide. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Nav */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white dark:bg-slate-950 border-t border-border z-40 pb-safe">
        <div className="flex justify-around items-center p-3">
          {[
            { label: "Home", href: "/", icon: <span className="text-xl leading-none">🏠</span> },
            { label: "Services", href: "/services", icon: <span className="text-xl leading-none">💼</span> },
            { label: "Contact", href: "/contact", icon: <span className="text-xl leading-none">✉️</span> },
            { label: "Book", href: "/book", icon: <span className="text-xl leading-none">📅</span> },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 text-[10px] uppercase tracking-wider font-semibold transition-colors ${
                location === item.href ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <Chatbot />
    </div>
  );
}
