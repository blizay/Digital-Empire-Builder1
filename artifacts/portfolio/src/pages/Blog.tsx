import { motion } from "framer-motion";

export default function Blog() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center max-w-3xl mx-auto px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-primary/10 w-24 h-24 rounded-full flex items-center justify-center mb-8"
      >
        <span className="text-4xl">✍️</span>
      </motion.div>
      <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Blog Coming Soon</h1>
      <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
        I'm currently writing deep-dive case studies and marketing strategies. Check back soon for high-value content.
      </p>
    </div>
  );
}
