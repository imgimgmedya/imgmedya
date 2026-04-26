"use client";

import { motion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa6";
import { SITE } from "@/lib/constants";

export function WhatsAppButton() {
  const message = encodeURIComponent(
    "Merhaba, web siteniz üzerinden iletişime geçiyorum."
  );
  const href = `https://wa.me/${SITE.whatsapp}?text=${message}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp ile iletişime geç"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 240, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.5)] sm:bottom-8 sm:right-8"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
      <FaWhatsapp size={26} className="relative z-10" />
    </motion.a>
  );
}
