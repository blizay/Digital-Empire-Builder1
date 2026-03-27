import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Clock, User, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { useSubmitBooking } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { SERVICES } from "@/lib/data";

const TIME_SLOTS = ["09:00 AM", "10:30 AM", "01:00 PM", "03:00 PM", "04:30 PM"];

const formSchema = z.object({
  name: z.string().min(2, "Name required"),
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
  service: z.string().optional(),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function Book() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(location.split('?')[1]);
  const defaultService = searchParams.get('service') || "";
  
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState(false);

  const { toast } = useToast();
  const { mutateAsync: submitBooking, isPending } = useSubmitBooking();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", phone: "", service: defaultService, message: "" }
  });

  const onSubmit = async (data: FormValues) => {
    if (!date || !time) {
      toast({ title: "Select date & time", variant: "destructive" });
      return;
    }

    try {
      await submitBooking({ 
        data: { 
          ...data, 
          date: format(date, "yyyy-MM-dd"), 
          time 
        } 
      });
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      toast({ title: "Booking failed", description: "Please try again.", variant: "destructive" });
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-card p-10 rounded-3xl border border-border shadow-xl text-center max-w-lg w-full"
        >
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-bold mb-4">Booking Confirmed!</h2>
          <p className="text-muted-foreground text-lg mb-8">
            Thanks for scheduling a call. A calendar invite has been sent to your email. I look forward to speaking with you!
          </p>
          <Button onClick={() => window.location.href = "/"} className="w-full rounded-full h-12 bg-primary text-white">
            Return to Home
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-12 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-3 gap-12">
        
        {/* Left Info Column */}
        <div className="lg:col-span-1 space-y-8">
          <div>
            <h1 className="text-4xl font-display font-bold mb-4">Book a Free Strategy Session</h1>
            <p className="text-muted-foreground text-lg">
              Let's analyze your current marketing efforts, identify the bottlenecks, and map out a growth plan.
            </p>
          </div>

          <div className="bg-card p-6 rounded-2xl border border-border">
            <h3 className="font-bold mb-4">What happens on this call?</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-primary mt-0.5" size={18} />
                <span className="text-sm">Deep dive into your business goals and current metrics</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-primary mt-0.5" size={18} />
                <span className="text-sm">Identification of immediate revenue opportunities</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-primary mt-0.5" size={18} />
                <span className="text-sm">Custom strategy roadmap tailored to your budget</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Booking Form */}
        <div className="lg:col-span-2 bg-card p-6 md:p-10 rounded-3xl border border-border shadow-xl">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            
            {/* Date & Time Selection */}
            <div className="space-y-8">
              <div>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><CalendarIcon size={20} className="text-primary"/> Select Date</h3>
                <div className="border border-border rounded-2xl p-4 bg-background w-full flex justify-center">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(d) => d < new Date(new Date().setHours(0,0,0,0)) || d.getDay() === 0 || d.getDay() === 6}
                    className="rounded-md w-full [&_table]:w-full [&_td]:py-2 [&_td]:text-center [&_th]:py-2 [&_.rdp-day]:w-full [&_.rdp-day]:h-10 [&_.rdp-day]:text-base"
                  />
                </div>
              </div>
              
              <div>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Clock size={20} className="text-primary"/> Select Time</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {TIME_SLOTS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTime(t)}
                      className={`py-4 rounded-xl border font-semibold text-base transition-all ${
                        time === t 
                          ? "border-primary bg-primary/10 text-primary shadow-md" 
                          : "border-border hover:border-primary/50 text-foreground"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <hr className="border-border" />

            {/* Details Form */}
            <div>
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2"><User size={20} className="text-primary"/> Your Details</h3>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Name *</label>
                  <input {...form.register("name")} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none" placeholder="John Doe" />
                  {form.formState.errors.name && <p className="text-red-500 text-xs">{form.formState.errors.name.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Email *</label>
                  <input {...form.register("email")} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none" placeholder="john@example.com" />
                  {form.formState.errors.email && <p className="text-red-500 text-xs">{form.formState.errors.email.message}</p>}
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Phone</label>
                  <input {...form.register("phone")} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none" placeholder="+234..." />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Service of Interest</label>
                  <select {...form.register("service")} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none">
                    <option value="">General Consultation</option>
                    {SERVICES.map(s => <option key={s.slug} value={s.slug}>{s.title}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-2 mb-8">
                <label className="text-sm font-semibold">Notes / Goals</label>
                <textarea {...form.register("message")} rows={3} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none resize-none" placeholder="Briefly describe your current marketing challenges..." />
              </div>

              <Button 
                type="submit" 
                disabled={isPending || !date || !time}
                className="w-full h-14 text-lg rounded-xl bg-primary-gradient"
              >
                {isPending ? "Confirming..." : "Confirm Booking"}
              </Button>
            </div>
            
          </form>
        </div>

      </div>
    </div>
  );
}
