import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Chatbot from "@/components/chat/Chatbot";
import { Button } from "@/components/ui/button";
import {
  FacebookIcon,
  InstagramIcon,
  XIcon,
  LinkedInIcon,
  YouTubeIcon,
  TikTokIcon,
} from "@/components/icons/SocialIcons";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Me", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const SOCIAL_LINKS = [
  { Icon: FacebookIcon, href: "https://facebook.com", label: "Facebook" },
  { Icon: InstagramIcon, href: "https://instagram.com", label: "Instagram" },
  { Icon: XIcon, href: "https://twitter.com", label: "X (Twitter)" },
  { Icon: LinkedInIcon, href: "https://linkedin.com", label: "LinkedIn" },
  { Icon: YouTubeIcon, href: "https://youtube.com", label: "YouTube" },
  { Icon: TikTokIcon, href: "https://tiktok.com", label: "TikTok" },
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
      {/* Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md border-b border-border shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-2">
            <span className="font-display font-bold text-xl md:text-2xl tracking-tight text-foreground group-hover:text-primary transition-colors">
              CBA<span className="text-primary">Marketing</span>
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
            <Button asChild className="bg-primary-gradient text-white rounded-full px-6 font-semibold shadow-lg shadow-primary/25">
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
            className="fixed inset-0 z-40 bg-background/97 backdrop-blur-xl pt-24 px-6 md:hidden"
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
              <Button asChild size="lg" className="bg-primary-gradient mt-4 rounded-full text-lg w-full text-white">
                <Link href="/book">Book Consultation</Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 w-full pt-[72px]">{children}</main>

      {/* Footer */}
      <footer className="navy-section text-white py-16 border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 lg:gap-8">
            {/* Brand column */}
            <div className="md:col-span-2">
              <span className="font-display font-bold text-2xl tracking-tight">
                CBA<span className="text-primary">Marketing</span>
              </span>
              <p className="mt-4 text-white/60 max-w-sm">
                I help businesses grow through data-driven marketing strategies, combining creativity with technical precision.
              </p>

              {/* Contact buttons */}
              <div className="mt-6 flex items-center gap-3">
                <a href="tel:+2348166032291" className="flex items-center gap-2 bg-white/10 hover:bg-white/15 px-4 py-2 rounded-full transition-colors text-sm">
                  <Phone size={16} className="text-primary" />
                  <span>Call</span>
                </a>
                <a href="https://wa.me/2348166032291" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-green-600/20 hover:bg-green-600/30 px-4 py-2 rounded-full transition-colors text-sm">
                  <MessageCircle size={16} className="text-green-400" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Social Media Icons */}
              <div className="mt-6 flex items-center gap-3 flex-wrap">
                {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="hover:scale-110 transition-transform duration-200 rounded-lg overflow-hidden"
                  >
                    <Icon size={32} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links + Contact Info — always 2-col side-by-side, then each becomes its own col on md */}
            <div className="col-span-1 md:col-span-2 grid grid-cols-2 gap-6 md:gap-8 md:contents">
              <div>
                <h4 className="font-bold text-lg mb-4">Quick Links</h4>
                <ul className="space-y-3 text-white/60">
                  <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
                  <li><Link href="/about" className="hover:text-primary transition-colors">About Me</Link></li>
                  <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
                  <li><Link href="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link></li>
                  <li><Link href="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
                  <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                  <li><Link href="/book" className="hover:text-primary transition-colors">Book Consultation</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-4">Contact Info</h4>
                <ul className="space-y-3 text-white/60 text-sm">
                  <li>📍 Ikeja, Lagos, Nigeria</li>
                  <li>📞 +234 816 603 2291</li>
                </ul>
                <Button asChild variant="outline" className="mt-6 border-white/20 text-white hover:bg-white hover:text-foreground text-sm">
                  <Link href="/book">Schedule a Call</Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-white/10 text-center text-white/40 text-sm">
            <p>© {new Date().getFullYear()} Christopher B. Ayomide · CBAMarketing. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <Chatbot />
    </div>
  );
}
