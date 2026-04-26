"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Sparkles, Star } from "lucide-react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-gradient-to-b from-background via-background to-secondary/30"
    >
      {/* Animated Grid Background */}
      <div className="absolute inset-0 -z-10">
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px),
                              linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
        
        {/* Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] bg-accent/15 rounded-full blur-[120px]"
        />
      </div>

      <motion.div style={{ y, opacity, scale }} className="container mx-auto px-4 lg:px-8 py-12 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="relative"
              >
                <Sparkles className="w-5 h-5 text-primary" />
              </motion.div>
              <span className="text-sm font-semibold text-primary tracking-wide">AI-Powered Design Revolution</span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] tracking-tight">
                <span className="block">Transform</span>
                <span className="block mt-2">Your Space with</span>
                <motion.span
                  className="relative inline-block mt-2"
                  whileHover={{ scale: 1.02 }}
                >
                  <span className="relative z-10 bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
                    AI Magic
                  </span>
                  <motion.svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 300 12"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, delay: 0.8 }}
                  >
                    <motion.path
                      d="M2 10C50 4 150 2 298 8"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                      className="text-primary"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
                    />
                  </motion.svg>
                </motion.span>
              </h1>
            </motion.div>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-xl md:text-2xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed font-light"
            >
              Generate stunning interior designs using text or photos. 
              Your AI assistant DecoBot brings your vision to life.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4"
            >
              <motion.div 
                whileHover={{ scale: 1.02, y: -2 }} 
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  size="lg"
                  className="rounded-full px-10 py-7 text-lg bg-foreground hover:bg-foreground/90 text-background font-semibold shadow-2xl shadow-foreground/25 transition-all duration-300 group"
                >
                  <span className="flex items-center gap-2">
                    Start Creating Free
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.span>
                  </span>
                </Button>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.02, y: -2 }} 
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-10 py-7 text-lg border-2 border-border text-foreground hover:bg-secondary font-semibold transition-all duration-300 group"
                >
                  <Play className="w-5 h-5 mr-2 fill-current" />
                  See it in Action
                </Button>
              </motion.div>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-8 justify-center lg:justify-start pt-6"
            >
              {/* Avatars */}
              <div className="flex items-center">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="w-10 h-10 rounded-full border-2 border-background bg-gradient-to-br from-primary/80 to-accent/80 flex items-center justify-center text-primary-foreground text-xs font-bold"
                    >
                      {String.fromCharCode(64 + i)}
                    </motion.div>
                  ))}
                </div>
                <div className="ml-4">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    <span className="font-semibold text-foreground">4.9</span> from 5K+ reviews
                  </p>
                </div>
              </div>

              {/* Stats Divider */}
              <div className="hidden sm:block w-px h-12 bg-border" />

              {/* Download Count */}
              <div>
                <motion.p
                  className="text-3xl font-bold text-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  50K+
                </motion.p>
                <p className="text-sm text-muted-foreground">Downloads</p>
              </div>
            </motion.div>
          </div>

          {/* Right Content - 3D Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative mx-auto max-w-sm lg:max-w-md perspective-1000">
              {/* Floating Cards */}
              <motion.div
                initial={{ opacity: 0, x: -50, y: -50 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="absolute -left-8 top-20 z-20"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-card/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl shadow-foreground/10 border border-border"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">Text to Image</p>
                      <p className="text-xs text-muted-foreground">Just describe it</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50, y: 50 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute -right-4 bottom-32 z-20"
              >
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="bg-card/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl shadow-foreground/10 border border-border"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Star className="w-6 h-6 text-accent fill-accent" />
                      </motion.div>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">DecoBot</p>
                      <p className="text-xs text-muted-foreground">AI Assistant</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Phone Frame */}
              <motion.div
                whileHover={{ rotateY: 5, rotateX: -5 }}
                transition={{ duration: 0.5 }}
                className="relative"
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative bg-foreground rounded-[3.5rem] p-2 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)]"
                >
                  {/* Phone Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-foreground rounded-b-3xl z-10" />
                  
                  {/* Phone Screen */}
                  <div className="bg-background rounded-[3rem] overflow-hidden aspect-[9/19] relative">
                    {/* Status Bar */}
                    <div className="absolute top-0 left-0 right-0 z-20 pt-2 px-8 flex justify-between items-center">
                      <span className="text-xs font-medium text-foreground">9:41</span>
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-2.5 bg-foreground/70 rounded-sm" />
                      </div>
                    </div>
                    
                    {/* App Content */}
                    <div className="h-full pt-12 pb-8 px-5 bg-gradient-to-b from-background to-secondary/30">
                      {/* App Header */}
                      <div className="flex items-center justify-between mb-5">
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
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                          <div className="w-5 h-5 rounded-full bg-primary/20" />
                        </div>
                      </div>

                      {/* Generated Image */}
                      <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 1, duration: 0.6 }}
                        className="relative rounded-3xl overflow-hidden aspect-square mb-4 shadow-xl"
                      >
                        <Image
                          src="/hero-room.jpg"
                          alt="AI Generated Interior"
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 1.4 }}
                          className="absolute bottom-3 left-3 right-3 flex items-center justify-between"
                        >
                          <span className="px-3 py-1.5 bg-background/90 backdrop-blur rounded-full text-xs font-medium text-foreground">
                            Modern Living
                          </span>
                          <motion.span
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="px-3 py-1.5 bg-primary rounded-full text-xs font-medium text-primary-foreground"
                          >
                            AI Generated
                          </motion.span>
                        </motion.div>
                      </motion.div>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary rounded-2xl cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4 text-primary-foreground" />
                          <span className="text-sm font-medium text-primary-foreground">Generate</span>
                        </motion.div>
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          className="flex-1 flex items-center justify-center gap-2 py-3 bg-secondary rounded-2xl cursor-pointer"
                        >
                          <span className="text-sm font-medium text-secondary-foreground">Chat</span>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Reflection */}
                <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-3/4 h-20 bg-gradient-to-b from-foreground/5 to-transparent blur-2xl rounded-full" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-primary"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
