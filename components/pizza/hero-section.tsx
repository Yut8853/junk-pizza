"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2])

  return (
    <section ref={ref} className="relative h-screen overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Image
          src="/images/hero-pizza.jpg"
          alt="Artisan Pizza"
          fill
          className="object-cover"
          priority
          quality={95}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full flex-col justify-between px-6 py-8 md:px-12 lg:px-20"
      >
        {/* Navigation */}
        <nav className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-serif text-2xl tracking-[0.3em] text-foreground md:text-3xl">
              FORNACE
            </span>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden items-center gap-8 text-sm tracking-widest md:flex"
          >
            {["MENU", "STORY", "ACCESS", "RESERVE"].map((item, i) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="relative text-foreground/80 transition-colors hover:text-primary after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all hover:after:w-full"
                >
                  {item}
                </a>
              </li>
            ))}
          </motion.ul>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col gap-1.5 md:hidden"
          >
            <span className="h-px w-6 bg-foreground" />
            <span className="h-px w-4 bg-foreground" />
          </motion.button>
        </nav>

        {/* Main Content */}
        <div className="flex flex-col items-center justify-center flex-1">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="text-center"
          >
            <h1 className="font-serif text-[12vw] font-light leading-[0.9] tracking-tight text-foreground md:text-[10vw] lg:text-[8vw]">
              <span className="block">FIRE</span>
              <span className="block italic text-primary">&</span>
              <span className="block">PASSION</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-8 max-w-md text-center text-sm leading-relaxed tracking-wide text-foreground/70"
          >
            薪窯の炎で焼き上げる、本格ナポリピッツァ。
            <br />
            東京・表参道で極上の一枚を。
          </motion.p>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex items-end justify-between"
        >
          <div className="text-xs tracking-widest text-foreground/50">
            <span className="block">OMOTESANDO</span>
            <span className="block">TOKYO</span>
          </div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs tracking-widest text-foreground/50">SCROLL</span>
            <div className="h-12 w-px bg-foreground/30" />
          </motion.div>

          <div className="text-xs tracking-widest text-foreground/50 text-right">
            <span className="block">EST.</span>
            <span className="block">2024</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
