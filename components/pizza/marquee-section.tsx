"use client"

import { motion } from "framer-motion"

export function MarqueeSection() {
  const items = [
    "WOOD FIRED",
    "・",
    "NAPOLI STYLE",
    "・",
    "ARTISAN",
    "・",
    "HAND MADE",
    "・",
    "48H FERMENTATION",
    "・",
  ]

  return (
    <section className="relative py-8 overflow-hidden border-y border-border/50">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          },
        }}
        className="flex whitespace-nowrap"
      >
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center">
            {items.map((item, j) => (
              <span
                key={`${i}-${j}`}
                className={`mx-4 text-sm tracking-[0.3em] ${
                  item === "・" ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </section>
  )
}
