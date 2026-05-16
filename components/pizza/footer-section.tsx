"use client"

import { motion } from "framer-motion"

export function FooterSection() {
  return (
    <footer className="relative py-20 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        {/* Top Section */}
        <div className="grid gap-12 md:grid-cols-3 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="font-serif text-3xl tracking-[0.2em]">FORNACE</span>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-xs">
              薪窯の炎で焼き上げる、本格ナポリピッツァ。
              東京・表参道で極上の一枚を。
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-8"
          >
            <div>
              <h4 className="mb-4 text-xs tracking-[0.2em] text-muted-foreground">EXPLORE</h4>
              <ul className="space-y-3 text-sm">
                {["Menu", "Story", "Access", "Reserve"].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="transition-colors hover:text-primary"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-xs tracking-[0.2em] text-muted-foreground">CONNECT</h4>
              <ul className="space-y-3 text-sm">
                {["Instagram", "Facebook", "Twitter"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="transition-colors hover:text-primary"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="mb-4 text-xs tracking-[0.2em] text-muted-foreground">NEWSLETTER</h4>
            <p className="mb-4 text-sm text-muted-foreground">
              最新情報やイベントのお知らせをお届けします
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 bg-background border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="bg-primary px-6 py-3 text-sm tracking-wider text-primary-foreground transition-colors hover:bg-primary/90"
              >
                →
              </button>
            </form>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-border" />

        {/* Bottom Section */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 md:flex-row">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-xs text-muted-foreground"
          >
            © 2024 FORNACE. All rights reserved.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex items-center gap-6 text-xs text-muted-foreground"
          >
            <a href="#" className="transition-colors hover:text-primary">Privacy Policy</a>
            <a href="#" className="transition-colors hover:text-primary">Terms of Service</a>
          </motion.div>
        </div>

        {/* Large Background Text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none"
        >
          <span className="block text-center font-serif text-[15vw] font-light tracking-tight text-foreground/[0.02] leading-none">
            FORNACE
          </span>
        </motion.div>
      </div>
    </footer>
  )
}
