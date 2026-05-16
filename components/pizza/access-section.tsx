"use client"

import { motion } from "framer-motion"

export function AccessSection() {
  return (
    <section id="access" className="relative py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Map / Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Stylized Map Representation */}
            <div className="relative aspect-square bg-secondary/50 overflow-hidden">
              {/* Abstract Grid */}
              <div className="absolute inset-0 grid grid-cols-8 grid-rows-8">
                {Array.from({ length: 64 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: Math.random() * 0.3 }}
                    transition={{ duration: 0.5, delay: i * 0.01 }}
                    viewport={{ once: true }}
                    className="border border-border/20"
                  />
                ))}
              </div>

              {/* Location Pin */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5, type: "spring" }}
                viewport={{ once: true }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <div className="relative">
                  <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/30"
                  />
                  <div className="h-4 w-4 rounded-full bg-primary" />
                </div>
              </motion.div>

              {/* Street Names */}
              <div className="absolute bottom-4 left-4 text-xs tracking-widest text-muted-foreground">
                <span className="block">表参道駅より徒歩5分</span>
                <span className="block text-primary">OMOTESANDO HILLS</span>
              </div>
            </div>

            {/* Decorative Elements */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              viewport={{ once: true }}
              className="absolute -top-4 -left-4 h-full w-full border border-primary/20 -z-10"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <span className="mb-4 text-xs tracking-[0.3em] text-primary">ACCESS</span>
            <h2 className="mb-12 font-serif text-5xl font-light leading-tight tracking-tight md:text-6xl">
              Visit <span className="italic text-primary">Us</span>
            </h2>

            <div className="space-y-8">
              {/* Address */}
              <div>
                <h3 className="mb-2 text-xs tracking-[0.2em] text-muted-foreground">ADDRESS</h3>
                <p className="text-sm leading-relaxed">
                  〒150-0001
                  <br />
                  東京都渋谷区神宮前4-12-10
                  <br />
                  表参道ヒルズ 本館B3F
                </p>
              </div>

              {/* Hours */}
              <div>
                <h3 className="mb-2 text-xs tracking-[0.2em] text-muted-foreground">HOURS</h3>
                <div className="text-sm space-y-1">
                  <div className="flex justify-between max-w-xs">
                    <span>Lunch</span>
                    <span className="text-muted-foreground">11:30 - 15:00 (L.O. 14:00)</span>
                  </div>
                  <div className="flex justify-between max-w-xs">
                    <span>Dinner</span>
                    <span className="text-muted-foreground">18:00 - 23:00 (L.O. 22:00)</span>
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div>
                <h3 className="mb-2 text-xs tracking-[0.2em] text-muted-foreground">CONTACT</h3>
                <p className="text-sm">
                  <a href="tel:03-1234-5678" className="transition-colors hover:text-primary">
                    03-1234-5678
                  </a>
                </p>
              </div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
                className="pt-8"
              >
                <a
                  href="#reserve"
                  className="group relative inline-flex items-center gap-4 bg-primary px-8 py-4 text-sm tracking-widest text-primary-foreground transition-all hover:bg-primary/90"
                >
                  <span>RESERVE A TABLE</span>
                  <motion.span
                    initial={{ x: 0 }}
                    whileHover={{ x: 4 }}
                    className="inline-block"
                  >
                    →
                  </motion.span>
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
