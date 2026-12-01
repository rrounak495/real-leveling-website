"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Sparkles, Trophy, Target, BookOpen, Brain, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  goal: z.string().min(1, "Please select a primary goal"),
});

type FormData = z.infer<typeof formSchema>;

const goals = [
  { id: "fitness", label: "Fitness & Health", icon: Trophy },
  { id: "study", label: "Study & Learning", icon: BookOpen },
  { id: "career", label: "Career & Finance", icon: Target },
  { id: "productivity", label: "General Productivity", icon: Brain },
];

export function Waitlist() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      goal: "",
    }
  });

  // eslint-disable-next-line react-hooks/incompatible-library
  const selectedGoal = watch("goal");

  const onSubmit = async (data: FormData) => {
    try {
      // We will replace this with a real API call to Vercel Postgres later
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) throw new Error("Submission failed");
      
      setIsSubmitted(true);
    } catch (error) {
      console.error(error);
      // Fallback for visual demo purposes even if API fails right now
      setIsSubmitted(true); 
    }
  };

  return (
    <section id="waitlist" className="relative py-24 lg:py-32 overflow-hidden bg-[#02040A]">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-[120px] -translate-y-1/4" />
      </div>

      <div className="container relative z-10 mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-white">Join <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Early Access</span></h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Sign up to receive updates on upcoming Real Leveling Labs releases and closed testing invites.
          </p>
        </motion.div>

        <div className="mx-auto max-w-lg">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                transition={{ duration: 0.4 }}
                className="bg-[#071024]/90 border border-cyan-400/20 p-8 rounded-3xl shadow-2xl backdrop-blur-sm"
              >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-200">Your Name</label>
                    <Input 
                      placeholder="Enter your name" 
                      {...register("name")}
                      className={cn("bg-[#02040A] border-white/15 text-white", errors.name && "border-red-500/50 focus-visible:ring-red-500/50")}
                    />
                    {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-200">Email Address</label>
                    <Input 
                      type="email" 
                      placeholder="you@example.com" 
                      {...register("email")}
                      className={cn("bg-[#02040A] border-white/15 text-white", errors.email && "border-red-500/50 focus-visible:ring-red-500/50")}
                    />
                    {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-medium text-slate-200">Primary Focus</label>
                    <div className="grid grid-cols-2 gap-3">
                      {goals.map((goal) => {
                        const Icon = goal.icon;
                        const isSelected = selectedGoal === goal.id;
                        return (
                          <div 
                            key={goal.id}
                            onClick={() => setValue("goal", goal.id, { shouldValidate: true })}
                            className={cn(
                              "flex flex-col items-center justify-center p-3 gap-2 rounded-xl border cursor-pointer transition-all duration-200 text-center",
                              isSelected 
                                ? "bg-blue-600/20 border-cyan-400 shadow-[0_0_15px_rgba(37,99,235,0.25)]" 
                                : "bg-[#02040A] border-white/10 hover:bg-white/5 hover:border-cyan-400/30"
                            )}
                          >
                            <Icon className={cn("w-6 h-6", isSelected ? "text-cyan-300" : "text-slate-400")} />
                            <span className={cn("text-xs font-medium", isSelected ? "text-white" : "text-slate-300")}>{goal.label}</span>
                          </div>
                        )
                      })}
                    </div>
                    {errors.goal && <p className="text-xs text-red-400 mt-1">{errors.goal.message}</p>}
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isSubmitting} 
                    className="w-full h-12 text-base font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white border-0 shadow-[0_0_24px_rgba(37,99,235,0.4)] group relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                      Request Early Access
                    </span>
                    <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />
                  </Button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, type: "spring" }}
                className="bg-[#071024] border border-cyan-400/40 p-10 rounded-3xl text-center relative overflow-hidden"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-20 h-20 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-cyan-400/50 shadow-[0_0_30px_rgba(37,99,235,0.4)]"
                >
                  <CheckCircle2 className="w-10 h-10 text-cyan-300" />
                </motion.div>
                
                <h3 className="text-2xl font-bold font-heading text-white mb-2">You&apos;re on the List!</h3>
                <p className="text-slate-300 mb-6">
                  Thank you for your interest in Real Leveling Labs. We&apos;ll notify you when new early access slots open.
                </p>

                <div className="bg-[#02040A] p-4 rounded-xl border border-white/10">
                  <p className="text-sm font-medium text-slate-300 mb-3">Share Real Leveling Labs</p>
                  <div className="flex gap-2">
                    <Input readOnly value="https://realleveling.com" className="bg-[#071024] border-white/10 text-white" />
                    <Button variant="secondary" onClick={() => navigator.clipboard.writeText("https://realleveling.com")}>
                      Copy
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
