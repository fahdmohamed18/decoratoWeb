"use client"

import { Button } from "@/components/ui/button"
import { Download, Sparkles, Star, CheckCircle2 } from "lucide-react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

const benefits = [
  "Free to download",
  "No credit card required",
  "Unlimited AI generations",
  "Access to community",
]

export function CTASection() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const rotate = useTransform(scrollYProgress, [0, 1], [5, -5])

  return (
    <section 
      ref={containerRef}
      className="py-32 lg:py-40 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-foreground" />
      
      {/* Animated Pattern */}
      <div className="absolute inset-0 -z-10 opacity-5">
        <motion.div
          animate={{
            backgroundPosition: ["0px 0px", "100px 100px"],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Gradient Orbs */}
      <motion.div
        style={{ y }}
        className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/30 rounded-full blur-[200px]"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [-100, 100]) }}
        className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[180px]"
      />

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-background/10 border border-background/20 mb-8"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-5 h-5 text-background" />
              </motion.div>
              <span className="text-sm font-semibold text-background tracking-wide">Start Your Design Journey</span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-background mb-8 leading-tight"
            >
              Ready to Transform
              <br />
              Your Space?
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-background/70 mb-10 leading-relaxed"
            >
              Join thousands of homeowners and designers who are creating stunning interiors with Decorato. Download the app and bring your vision to life.
            </motion.p>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-2 gap-4 mb-12"
            >
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-background/80 font-medium">{benefit}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.div 
                whileHover={{ scale: 1.02, y: -3 }} 
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  size="lg"
                  className="rounded-full px-10 py-7 text-lg bg-background text-foreground hover:bg-background/90 font-semibold shadow-2xl transition-all duration-300 group w-full sm:w-auto"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download for iOS
                </Button>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.02, y: -3 }} 
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-10 py-7 text-lg border-2 border-background/30 text-background hover:bg-background/10 font-semibold transition-all duration-300 group w-full sm:w-auto"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download for Android
                </Button>
              </motion.div>
            </motion.div>

            {/* Rating */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex items-center gap-4 mt-10 pt-10 border-t border-background/10"
            >
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <div>
                <p className="text-background font-semibold">4.9 out of 5</p>
                <p className="text-background/60 text-sm">Based on 5,000+ reviews</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative mx-auto max-w-xs lg:max-w-sm">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/50 to-accent/50 rounded-[4rem] blur-3xl scale-90" />

              {/* Phone */}
              <motion.div
                style={{ rotate }}
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <div className="relative bg-background rounded-[3.5rem] p-2 shadow-2xl">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-background rounded-b-3xl z-10" />
                  
                  {/* Screen */}
                  <div className="rounded-[3rem] overflow-hidden aspect-[9/19] bg-secondary">
                    {/* App Preview */}
                    <div className="h-full pt-12 pb-8 px-5">
                      {/* Header */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                          <Image
                            src="/logo.png"
                            alt="Decorato"
                            width={32}
                            height={32}
                            className="w-8 h-8 object-contain"
                          />
                          <span className="font-semibold text-foreground text-sm">Decorato</span>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-primary/10" />
                      </div>

                      {/* Search */}
                      <div className="bg-card rounded-2xl p-4 mb-5 border border-border">
                        <p className="text-muted-foreground text-sm">Describe your dream room...</p>
                      </div>

                      {/* Gallery Preview */}
                      <div className="grid grid-cols-2 gap-3">
                        <motion.div
                          animate={{ scale: [1, 1.02, 1] }}
                          transition={{ duration: 3, repeat: Infinity }}
                          className="aspect-square rounded-2xl overflow-hidden relative"
                        >
                          <Image src="/gallery-1.jpg" alt="Design" fill className="object-cover" />
                        </motion.div>
                        <motion.div
                          animate={{ scale: [1.02, 1, 1.02] }}
                          transition={{ duration: 3, repeat: Infinity }}
                          className="aspect-square rounded-2xl overflow-hidden relative"
                        >
                          <Image src="/gallery-2.jpg" alt="Design" fill className="object-cover" />
                        </motion.div>
                        <motion.div
                          animate={{ scale: [1, 1.02, 1] }}
                          transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                          className="aspect-square rounded-2xl overflow-hidden relative"
                        >
                          <Image src="/gallery-3.jpg" alt="Design" fill className="object-cover" />
                        </motion.div>
                        <motion.div
                          animate={{ scale: [1.02, 1, 1.02] }}
                          transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                          className="aspect-square rounded-2xl overflow-hidden relative"
                        >
                          <Image src="/gallery-4.jpg" alt="Design" fill className="object-cover" />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Stats Cards */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                animate={{ y: [0, -10, 0] }}
                className="absolute -left-16 top-1/4 bg-card/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-border hidden lg:block"
              >
                <div className="text-center">
                  <p className="text-3xl font-bold text-foreground">50K+</p>
                  <p className="text-sm text-muted-foreground">Downloads</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                animate={{ y: [0, 10, 0] }}
                className="absolute -right-16 bottom-1/3 bg-card/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-border hidden lg:block"
              >
                <div className="text-center">
                  <p className="text-3xl font-bold text-foreground">10K+</p>
                  <p className="text-sm text-muted-foreground">Designs Created</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
