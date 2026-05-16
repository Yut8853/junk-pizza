"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

export function GallerySection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"])
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "15%"])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 5])

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-4 block text-xs tracking-[0.3em] text-primary">ATMOSPHERE</span>
          <h2 className="font-serif text-5xl font-light leading-tight tracking-tight md:text-6xl">
            The <span className="italic text-primary">Space</span>
          </h2>
        </motion.div>

        {/* Gallery Grid */}
        <div className="relative grid gap-4 md:grid-cols-3 md:gap-6">
          {/* Large Image */}
          <motion.div
            style={{ y: y1, rotate }}
            className="relative aspect-[3/4] overflow-hidden md:col-span-2 md:row-span-2 md:aspect-auto"
          >
            <Image
              src="/images/interior.jpg"
              alt="店内"
              fill
              className="object-cover"
              quality={90}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            
            {/* Floating Text */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="absolute bottom-8 left-8"
            >
              <span className="font-serif text-4xl font-light italic text-foreground md:text-5xl">
                Warmth
              </span>
            </motion.div>
          </motion.div>

          {/* Small Images */}
          <motion.div
            style={{ y: y2 }}
            className="relative aspect-square overflow-hidden"
          >
            <Image
              src="/images/hero-pizza.jpg"
              alt="ピッツァ"
              fill
              className="object-cover"
              quality={85}
            />
          </motion.div>

          <motion.div
            style={{ y: y2 }}
            className="relative aspect-square overflow-hidden"
          >
            <Image
              src="/images/chef.jpg"
              alt="シェフ"
              fill
              className="object-cover"
              quality={85}
            />
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-4"
        >
          {[
            { number: "400°", label: "窯の温度" },
            { number: "90", label: "秒で焼き上げ", suffix: "sec" },
            { number: "48", label: "時間低温発酵", suffix: "h" },
            { number: "100%", label: "イタリア産小麦" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <span className="font-serif text-4xl font-light text-primary md:text-5xl">
                {stat.number}
                {stat.suffix && <span className="text-lg">{stat.suffix}</span>}
              </span>
              <p className="mt-2 text-xs tracking-widest text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
