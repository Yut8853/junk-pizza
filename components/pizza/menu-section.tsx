"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import Image from "next/image"

const pizzas = [
  {
    id: "margherita",
    name: "Margherita",
    nameJa: "マルゲリータ",
    description: "水牛モッツァレラ、サン・マルツァーノトマト、バジル、E.V.オリーブオイル",
    price: "2,200",
    image: "/images/pizza-margherita.jpg",
  },
  {
    id: "quattro",
    name: "Quattro Formaggi",
    nameJa: "クアトロフォルマッジ",
    description: "4種のチーズ、アカシアハニー、くるみ",
    price: "2,800",
    image: "/images/pizza-quattro.jpg",
  },
  {
    id: "diavola",
    name: "Diavola",
    nameJa: "ディアボラ",
    description: "スパイシーサラミ、フレッシュチリ、モッツァレラ、トマトソース",
    price: "2,600",
    image: "/images/pizza-diavola.jpg",
  },
]

export function MenuSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"])

  return (
    <section id="menu" ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Background Text */}
      <motion.div
        style={{ x }}
        className="absolute top-20 left-0 whitespace-nowrap pointer-events-none"
      >
        <span className="font-serif text-[20vw] font-light tracking-tight text-foreground/[0.02]">
          MENU・MENU・MENU・MENU
        </span>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div className="mb-20 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="mb-4 block text-xs tracking-[0.3em] text-primary">SIGNATURE</span>
            <h2 className="font-serif text-5xl font-light leading-tight tracking-tight md:text-6xl lg:text-7xl">
              Our
              <span className="italic text-primary"> Pizzas</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-sm text-sm leading-relaxed text-muted-foreground"
          >
            厳選された素材と職人の技が織りなす、
            至極のピッツァコレクション
          </motion.p>
        </div>

        {/* Pizza Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {pizzas.map((pizza, index) => (
            <motion.div
              key={pizza.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true, margin: "-50px" }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative aspect-square overflow-hidden bg-secondary">
                <Image
                  src={pizza.image}
                  alt={pizza.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  quality={90}
                />

                {/* Overlay */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: hoveredIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"
                />

                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1.5">
                  <span className="text-xs tracking-widest text-foreground">¥{pizza.price}</span>
                </div>

                {/* Hover Content */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: hoveredIndex === index ? 1 : 0,
                    y: hoveredIndex === index ? 0 : 20,
                  }}
                  transition={{ duration: 0.4 }}
                  className="absolute bottom-0 left-0 right-0 p-6"
                >
                  <p className="text-sm leading-relaxed text-foreground/80">
                    {pizza.description}
                  </p>
                </motion.div>
              </div>

              {/* Text Content */}
              <div className="mt-6">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-2xl font-light tracking-tight transition-colors group-hover:text-primary">
                    {pizza.name}
                  </h3>
                  <span className="text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{pizza.nameJa}</p>
              </div>

              {/* Decorative Line */}
              <motion.div
                initial={false}
                animate={{
                  scaleX: hoveredIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.4 }}
                className="absolute -bottom-2 left-0 h-px w-full bg-primary origin-left"
              />
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 flex justify-center"
        >
          <a
            href="#"
            className="group relative inline-flex items-center gap-4 text-sm tracking-widest transition-colors hover:text-primary"
          >
            <span className="h-px w-12 bg-current transition-all group-hover:w-16" />
            VIEW FULL MENU
            <span className="h-px w-12 bg-current transition-all group-hover:w-16" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
