"use client"

import { motion } from "framer-motion"
import { useState } from "react"

export function ReserveSection() {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: "",
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle reservation submission
    console.log(formData)
  }

  return (
    <section id="reserve" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="mb-4 block text-xs tracking-[0.3em] text-primary">RESERVATION</span>
            <h2 className="mb-8 font-serif text-5xl font-light leading-tight tracking-tight md:text-6xl lg:text-7xl">
              Reserve
              <br />
              <span className="italic text-primary">Your Table</span>
            </h2>

            <p className="mb-8 text-sm leading-relaxed text-muted-foreground max-w-md">
              特別な夜を、最高のピッツァとともに。
              ご予約は2名様より承っております。
              お電話でもご予約いただけます。
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="h-px w-8 bg-primary" />
                <span className="text-sm text-muted-foreground">ランチ 11:30 - 15:00</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="h-px w-8 bg-primary" />
                <span className="text-sm text-muted-foreground">ディナー 18:00 - 23:00</span>
              </div>
            </div>

            {/* Decorative */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              viewport={{ once: true }}
              className="mt-16 hidden lg:block"
            >
              <span className="font-serif text-[8vw] font-light italic text-foreground/[0.03]">
                Benvenuti
              </span>
            </motion.div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Date & Time */}
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs tracking-[0.2em] text-muted-foreground">
                    DATE
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-background border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs tracking-[0.2em] text-muted-foreground">
                    TIME
                  </label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-background border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none transition-colors appearance-none cursor-pointer"
                    required
                  >
                    <option value="">Select time</option>
                    <option value="11:30">11:30</option>
                    <option value="12:00">12:00</option>
                    <option value="12:30">12:30</option>
                    <option value="13:00">13:00</option>
                    <option value="18:00">18:00</option>
                    <option value="18:30">18:30</option>
                    <option value="19:00">19:00</option>
                    <option value="19:30">19:30</option>
                    <option value="20:00">20:00</option>
                    <option value="20:30">20:30</option>
                    <option value="21:00">21:00</option>
                  </select>
                </div>
              </div>

              {/* Guests */}
              <div>
                <label className="mb-2 block text-xs tracking-[0.2em] text-muted-foreground">
                  GUESTS
                </label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full bg-background border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none transition-colors appearance-none cursor-pointer"
                  required
                >
                  <option value="">Number of guests</option>
                  {[2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>{n} guests</option>
                  ))}
                </select>
              </div>

              {/* Name */}
              <div>
                <label className="mb-2 block text-xs tracking-[0.2em] text-muted-foreground">
                  NAME
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="お名前"
                  className="w-full bg-background border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none transition-colors"
                  required
                />
              </div>

              {/* Email & Phone */}
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs tracking-[0.2em] text-muted-foreground">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@example.com"
                    className="w-full bg-background border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs tracking-[0.2em] text-muted-foreground">
                    PHONE
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="090-0000-0000"
                    className="w-full bg-background border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-xs tracking-[0.2em] text-muted-foreground">
                  MESSAGE (OPTIONAL)
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="アレルギーやご要望など"
                  rows={4}
                  className="w-full bg-background border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-primary py-4 text-sm tracking-widest text-primary-foreground transition-colors hover:bg-primary/90"
              >
                CONFIRM RESERVATION
              </motion.button>

              <p className="text-center text-xs text-muted-foreground">
                ご予約確定後、確認メールをお送りいたします
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
