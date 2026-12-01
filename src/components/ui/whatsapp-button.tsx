"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

export function WhatsAppButton() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{
        scale: 1.08,
        boxShadow: "0px 0px 24px rgba(34, 211, 238, 0.45)",
      }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-[#071024] border border-cyan-400/35 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.6)] overflow-hidden group"
      aria-label="Chat with us on WhatsApp"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
      <div
        className="absolute inset-0 rounded-full border border-cyan-400/30 animate-ping pointer-events-none"
        style={{ animationDuration: "3s" }}
      />
    </motion.a>
  );
}
