"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

export function PhilosophySection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"])
  const textY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"])

  return (
    <section id="story" ref={ref} className="relative min-h-screen py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        {/* Large Typography */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20"
        >
          <h2 className="font-serif text-[18vw] font-light leading-[0.85] tracking-tight text-foreground/[0.03] md:text-[12vw]">
            Philosophy
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <motion.div
            style={{ y: imageY }}
            className="relative aspect-[4/5] overflow-hidden"
          >
            <motion.div
              initial={{ scale: 1.2, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              viewport={{ once: true }}
              className="h-full w-full"
            >
              <Image
                src="/images/chef.jpg"
                alt="職人"
                fill
                className="object-cover"
                quality={90}
              />
            </motion.div>

            {/* Decorative Frame */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              viewport={{ once: true }}
              className="absolute -bottom-4 -right-4 h-full w-full border border-primary/30 -z-10"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            style={{ y: textY }}
            className="flex flex-col justify-center lg:py-20"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-4 text-xs tracking-[0.3em] text-primary"
            >
              OUR PHILOSOPHY
            </motion.span>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="mb-8 font-serif text-4xl font-light leading-tight tracking-tight md:text-5xl"
            >
              <span className="text-balance">炎と向き合い、</span>
              <br />
              <span className="italic text-primary">一枚一枚</span>
              <span className="text-balance">に想いを込めて</span>
            </motion.h3>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6 text-sm leading-relaxed text-muted-foreground"
            >
              <p>
                ナポリの伝統を受け継ぎながら、日本の食材と出会う。
                400度の窯で90秒。その瞬間に、すべてが決まる。
              </p>
              <p>
                生地は48時間かけて低温発酵。
                小麦の香りを最大限に引き出し、
                外はカリッと、中はもっちりとした
                理想の食感を追求しています。
              </p>
              <p>
                サン・マルツァーノ種のトマト、
                水牛のモッツァレラ、
                そして日本各地から届く旬の食材。
                素材の声に耳を傾け、最高の一枚を焼き上げます。
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="mt-12 flex items-center gap-4"
            >
              <div className="h-px flex-1 bg-border" />
              <span className="font-serif text-sm italic text-muted-foreground">Since 2024</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Background Accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 h-[60%] w-1/3 bg-gradient-to-l from-primary/5 to-transparent -z-20" />
    </section>
  )
}
