"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, CheckCircle2, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { cn } from "@/lib/utils";
import { PRIVACY_EMAIL, SUPPORT_EMAIL, WHATSAPP_URL } from "@/lib/constants";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  subject: z.string().min(2, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [showToast, setShowToast] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    void data;
    setShowToast(true);
    reset();

    setTimeout(() => {
      setShowToast(false);
    }, 3500);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#02040A] relative overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[150px]" />
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 bg-[#071024] border border-cyan-400/50 text-white px-6 py-4 rounded-xl shadow-[0_0_30px_rgba(37,99,235,0.35)] backdrop-blur-md flex items-center gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-cyan-400" />
            <span className="font-medium">
              Message received. You can also email {SUPPORT_EMAIL} directly.
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4 sm:px-6 max-w-2xl relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600/15 border border-cyan-400/30 mb-6 shadow-[0_0_30px_rgba(37,99,235,0.2)]">
            <Mail className="w-8 h-8 text-cyan-300" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black font-heading mb-4 text-white tracking-tight">
            Contact Real Leveling Labs
          </h1>
          <p className="text-lg text-slate-300 mb-6">
            Reach our support and developer team for LevoRun, REAL LEVELING,
            privacy inquiries, or partnerships.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 mb-6">
            <div className="flex flex-col items-center justify-center p-6 rounded-2xl border border-white/10 bg-[#071024]/85 hover:border-cyan-400/40 transition-colors">
              <Mail className="w-7 h-7 text-cyan-300 mb-3" />
              <span className="text-xs text-slate-400 font-semibold mb-1 uppercase tracking-widest">
                Support Email
              </span>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="text-cyan-300 font-bold hover:text-white hover:underline text-base"
              >
                {SUPPORT_EMAIL}
              </a>
              <span className="text-xs text-slate-400 mt-3 mb-0.5 uppercase tracking-widest">
                Developer / Privacy
              </span>
              <a
                href={`mailto:${PRIVACY_EMAIL}`}
                className="text-blue-400 font-semibold hover:text-cyan-300 hover:underline text-sm"
              >
                {PRIVACY_EMAIL}
              </a>
            </div>

            <div className="flex flex-col items-center justify-center p-6 rounded-2xl border border-white/10 bg-[#071024]/85 hover:border-cyan-400/40 transition-colors">
              <Phone className="w-7 h-7 text-cyan-300 mb-3" />
              <span className="text-xs text-slate-400 font-semibold mb-1 uppercase tracking-widest">
                Phone / WhatsApp
              </span>
              <div className="flex items-center gap-3 mt-1">
                <a
                  href="tel:+919309775855"
                  className="text-cyan-300 font-bold hover:text-white hover:underline text-base"
                >
                  +91 9309775855
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 rounded-full hover:bg-cyan-500/30 transition-all cursor-pointer"
                  aria-label="Chat on WhatsApp"
                >
                  <FaWhatsapp className="w-4 h-4" />
                </a>
              </div>
              <p className="text-xs text-slate-400 mt-3">
                CBD Belapur, Maharashtra, India
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#071024]/85 border border-cyan-400/20 p-6 sm:p-8 rounded-3xl shadow-2xl backdrop-blur-sm">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200">
                  Your Name
                </label>
                <Input
                  placeholder="Enter your name"
                  {...register("name")}
                  className={cn(
                    "bg-[#02040A] border-white/15 text-white",
                    errors.name && "border-red-500/60"
                  )}
                />
                {errors.name && (
                  <p className="text-xs text-red-400 mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  {...register("email")}
                  className={cn(
                    "bg-[#02040A] border-white/15 text-white",
                    errors.email && "border-red-500/60"
                  )}
                />
                {errors.email && (
                  <p className="text-xs text-red-400 mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200">
                Subject
              </label>
              <Input
                placeholder="LevoRun / Support / Inquiry"
                {...register("subject")}
                className={cn(
                  "bg-[#02040A] border-white/15 text-white",
                  errors.subject && "border-red-500/60"
                )}
              />
              {errors.subject && (
                <p className="text-xs text-red-400 mt-1">
                  {errors.subject.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200">
                Message
              </label>
              <textarea
                placeholder="Describe how we can help..."
                {...register("message")}
                rows={5}
                className={cn(
                  "flex w-full rounded-md border border-white/15 bg-[#02040A] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 transition-colors duration-200 resize-none",
                  errors.message && "border-red-500/60"
                )}
              />
              {errors.message && (
                <p className="text-xs text-red-400 mt-1">
                  {errors.message.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 text-base font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white border-0 shadow-[0_0_24px_rgba(37,99,235,0.4)]"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
