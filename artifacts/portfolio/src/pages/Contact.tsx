import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { useSubmitContact } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  businessType: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
  const { toast } = useToast();
  const { mutateAsync: submitContact, isPending } = useSubmitContact();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "", email: "", phone: "", businessType: "", message: ""
    }
  });

  const onSubmit = async (data: FormValues) => {
    try {
      await submitContact({ data });
      toast({
        title: "Message Sent!",
        description: "I'll get back to you within 24 hours.",
      });
      form.reset();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try WhatsApp instead.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="pt-12 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Let's Talk Growth</h1>
        <p className="text-lg text-muted-foreground">Reach out directly or drop a message below.</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-12 items-start">
        
        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 space-y-8"
        >
          <div className="bg-card p-8 rounded-3xl border border-border shadow-sm">
            <h3 className="text-2xl font-bold mb-6">Direct Contact</h3>
            <div className="space-y-6">
              <a href="tel:+2348166032291" className="flex items-center gap-4 group">
                <div className="bg-primary/10 p-4 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Call Me</p>
                  <p className="font-bold text-lg">+234 816 603 2291</p>
                </div>
              </a>
              <a href="mailto:hello@example.com" className="flex items-center gap-4 group">
                <div className="bg-primary/10 p-4 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email Me</p>
                  <p className="font-bold text-lg">Contact Form →</p>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-4 rounded-xl text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-bold text-lg">Ikeja, Lagos, Nigeria</p>
                </div>
              </div>
            </div>
            
            <hr className="my-8 border-border" />
            
            <a 
              href="https://wa.me/2348166032291" 
              target="_blank" 
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-[#25D366]/30"
            >
              <MessageCircle size={24} /> Chat on WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-3 bg-card p-8 md:p-10 rounded-3xl border border-border shadow-xl shadow-black/5"
        >
          <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Full Name *</label>
                <input 
                  {...form.register("name")}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" 
                  placeholder="John Doe"
                />
                {form.formState.errors.name && <p className="text-red-500 text-xs">{form.formState.errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Email *</label>
                <input 
                  {...form.register("email")}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" 
                  placeholder="john@company.com"
                />
                {form.formState.errors.email && <p className="text-red-500 text-xs">{form.formState.errors.email.message}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Phone (Optional)</label>
                <input 
                  {...form.register("phone")}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" 
                  placeholder="+234 800 000 0000"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Business Type</label>
                <input 
                  {...form.register("businessType")}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" 
                  placeholder="E-commerce, SaaS, etc."
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Message *</label>
              <textarea 
                {...form.register("message")}
                rows={5}
                className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none" 
                placeholder="Tell me about your goals..."
              />
              {form.formState.errors.message && <p className="text-red-500 text-xs">{form.formState.errors.message.message}</p>}
            </div>

            <Button 
              type="submit" 
              disabled={isPending}
              className="w-full h-14 text-lg rounded-xl bg-primary-gradient shadow-lg shadow-primary/25"
            >
              {isPending ? "Sending..." : "Send Message"} <Send className="ml-2" size={20} />
            </Button>
          </form>
        </motion.div>

      </div>
    </div>
  );
}
