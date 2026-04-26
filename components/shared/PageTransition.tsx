"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export function PageTransition() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    setShow(true);
    const t = setTimeout(() => setShow(false), 700);
    const seg = pathname.split("/").filter(Boolean).pop() ?? "Anasayfa";
    setLabel(decodeURIComponent(seg).replace(/-/g, " "));
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: "-100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-background"
        >
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.15, duration: 0.3 }}
            className="font-display text-4xl italic font-medium uppercase tracking-[0.2em] text-foreground md:text-6xl"
          >
            {label}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
