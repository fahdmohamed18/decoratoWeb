"use client"

import { Upload, MessageSquare, Download, Share2 } from "lucide-react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload or Describe",
    description: "Start by uploading a photo of your space or simply describe your dream room in natural language.",
    image: "/gallery-1.jpg",
  },
  {
    number: "02",
    icon: MessageSquare,
    title: "Chat with DecoBot",
    description: "Refine your design with DecoBot. Ask questions, get suggestions, and tweak every detail.",
    image: "/gallery-2.jpg",
  },
  {
    number: "03",
    icon: Download,
    title: "Generate & Save",
    description: "Watch as AI transforms your ideas into beautiful, photorealistic interior designs.",
    image: "/gallery-3.jpg",
  },
  {
    number: "04",
    icon: Share2,
    title: "Share with Community",
    description: "Share your creations with the community, explore others designs, and get inspired.",
    image: "/gallery-4.jpg",
  },
]

export function HowItWorksSection() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"])

  return (
    <section
      ref={containerRef}
      id="how-it-works"
      className="py-32 lg:py-40 relative overflow-hidden bg-secondary/30"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-4xl mx-auto mb-20 lg:mb-28"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-background border border-border mb-8"
          >
            <span className="text-sm font-semibold text-foreground tracking-wide">How It Works</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8 leading-tight"
          >
            From Idea to Reality
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              in 4 Simple Steps
            </span>
          </motion.h2>
        </motion.div>

        {/* Steps */}
        <div className="relative max-w-6xl mx-auto">
          {/* Vertical Timeline Line */}
          <div className="absolute left-8 lg:left-1/2 lg:-translate-x-px top-0 bottom-0 w-0.5 bg-border hidden md:block">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-primary via-primary to-accent origin-top"
            />
          </div>

          {/* Steps */}
          <div className="space-y-16 lg:space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className={`relative flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Number Badge - Mobile */}
                <div className="md:hidden w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl shrink-0">
                  {step.number}
                </div>

                {/* Content */}
                <motion.div
                  whileHover={{ x: index % 2 === 0 ? 10 : -10 }}
                  transition={{ duration: 0.3 }}
                  className={`flex-1 ${
                    index % 2 === 0 ? "lg:text-right lg:pr-16" : "lg:pl-16"
                  }`}
                >
                  <div className="bg-card rounded-3xl p-8 lg:p-10 border border-border hover:border-primary/30 transition-colors duration-500 hover:shadow-xl hover:shadow-primary/5">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 ${
                        index % 2 === 0 ? "lg:ml-auto" : ""
                      }`}
                    >
                      <step.icon className="w-7 h-7 text-primary" />
                    </motion.div>

                    <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                      {step.title}
                    </h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>

                {/* Center Number - Desktop */}
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  transition={{ type: "spring", stiffness: 400 }}
                  className="hidden md:flex w-16 h-16 rounded-full bg-primary items-center justify-center text-primary-foreground font-bold text-xl shrink-0 shadow-lg shadow-primary/30 z-10"
                >
                  {step.number}
                </motion.div>

                {/* Image */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.5 }}
                  className="flex-1"
                >
                  <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-foreground/10">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
