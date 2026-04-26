"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles, Star, WandSparkles } from "lucide-react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.55], [1, 0.96]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[radial-gradient(circle_at_15%_20%,hsl(var(--primary)/0.16),transparent_34%),radial-gradient(circle_at_90%_12%,hsl(var(--accent)/0.16),transparent_34%),linear-gradient(to_bottom,hsl(var(--background)),hsl(var(--background)),hsl(var(--secondary)/0.34))]"
    >
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.07] dark:opacity-[0.15]"
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px),
                              linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: "72px 72px",
          }}
        />

        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            opacity: [0.2, 0.45, 0.2],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-primary/35 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.4, 0.15],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] bg-accent/30 rounded-full blur-[120px]"
        />
      </div>

      <motion.div
        style={{ y, opacity, scale }}
        className="container mx-auto px-4 lg:px-8 py-12 lg:py-0"
      >
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-14 lg:gap-20 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-card/70 border border-border/60 backdrop-blur"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="relative"
              >
                <Sparkles className="w-5 h-5 text-primary" />
              </motion.div>
              <span className="text-sm font-semibold text-primary tracking-wide">
                Design Studio 4D Experience
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.03] tracking-tight">
                <span className="block">Make Every Room</span>
                <span className="block mt-2">Feel Like a</span>
                <motion.span
                  className="relative inline-block mt-3"
                  whileHover={{ scale: 1.02 }}
                >
                  <span className="relative z-10 bg-gradient-to-r from-primary via-emerald-400 to-amber-400 bg-clip-text text-transparent">
                    Living Artwork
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
                      className="text-accent"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: 1.2,
                        delay: 0.8,
                        ease: "easeOut",
                      }}
                    />
                  </motion.svg>
                </motion.span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light"
            >
              Write one prompt, upload one photo, and watch Decorato blend
              lighting, furniture, and style into a cinematic interior concept
              in seconds.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mx-auto lg:mx-0 max-w-2xl rounded-3xl border border-border/70 bg-card/75 backdrop-blur-xl p-4 md:p-5"
            >
              <div className="flex flex-wrap gap-2 mb-3">
                {[
                  "Warm Japandi",
                  "Museum Lighting",
                  "Acoustic Comfort",
                  "Biophilic Mood",
                ].map((tag, index) => (
                  <span
                    key={tag}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      index % 2 === 0
                        ? "bg-primary/15 text-primary"
                        : "bg-accent/15 text-accent"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/65 px-4 py-3 text-left">
                <p className="text-sm text-muted-foreground">
                  Prompt Playground
                </p>
                <p className="mt-1 text-sm md:text-base text-foreground font-medium">
                  "Design a calm studio with sculptural sofa, oak textures,
                  hidden LED strips, and gallery wall rhythm."
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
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
                    Build My First Concept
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
                  Watch 60s Demo
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-wrap items-center gap-8 justify-center lg:justify-start pt-3"
            >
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
                      <Star
                        key={i}
                        className="w-4 h-4 fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    <span className="font-semibold text-foreground">4.9</span>{" "}
                    from 5K+ reviews
                  </p>
                </div>
              </div>

              <div className="hidden sm:block w-px h-12 bg-border" />

              <div className="text-left">
                <motion.p
                  className="text-3xl font-bold text-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  50K+
                </motion.p>
                <p className="text-sm text-muted-foreground">
                  Concepts generated
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative mx-auto max-w-sm lg:max-w-md">
              <motion.div
                initial={{ opacity: 0, x: -50, y: -50 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="absolute -left-8 top-20 z-20 hidden md:block"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="bg-card/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl shadow-foreground/10 border border-border"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <WandSparkles className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">
                        Style Mixer
                      </p>
                      <p className="text-xs text-muted-foreground">
                        3 styles, one vision
                      </p>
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
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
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
                      <p className="font-semibold text-foreground text-sm">
                        Mood Lock
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Keeps your vibe
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                whileHover={{ rotateY: 5, rotateX: -5 }}
                transition={{ duration: 0.5 }}
                className="relative"
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative bg-foreground rounded-[3.5rem] p-2 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.45)]"
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-foreground rounded-b-3xl z-10" />

                  <div className="bg-background rounded-[3rem] overflow-hidden aspect-[9/19] relative">
                    <div className="absolute top-0 left-0 right-0 z-20 pt-2 px-8 flex justify-between items-center">
                      <span className="text-xs font-medium text-foreground">
                        9:41
                      </span>
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-2.5 bg-foreground/70 rounded-sm" />
                      </div>
                    </div>

                    <div className="h-full pt-12 pb-8 px-5 bg-gradient-to-b from-background via-background to-secondary/35">
                      <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-3">
                          <Image
                            src="/logo.png"
                            alt="Decorato"
                            width={32}
                            height={32}
                            className="w-8 h-8 object-contain"
                          />
                          <span className="font-semibold text-foreground text-sm">
                            Decorato
                          </span>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center border border-border/60">
                          <div className="w-5 h-5 rounded-full bg-primary/25" />
                        </div>
                      </div>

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
                        <div className="absolute inset-0 bg-gradient-to-t from-foreground/35 to-transparent" />
                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 1.4 }}
                          className="absolute bottom-3 left-3 right-3 flex items-center justify-between"
                        >
                          <span className="px-3 py-1.5 bg-background/90 backdrop-blur rounded-full text-xs font-medium text-foreground">
                            Gallery Loft
                          </span>
                          <motion.span
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="px-3 py-1.5 bg-primary rounded-full text-xs font-medium text-primary-foreground"
                          >
                            Render Ready
                          </motion.span>
                        </motion.div>
                      </motion.div>

                      <div className="rounded-2xl border border-border/65 bg-card/75 p-3 mb-3">
                        <p className="text-xs text-muted-foreground">
                          Scene DNA
                        </p>
                        <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                          <div className="rounded-xl bg-primary/12 px-2 py-2 text-[11px] font-semibold text-primary">
                            Wood 62%
                          </div>
                          <div className="rounded-xl bg-accent/12 px-2 py-2 text-[11px] font-semibold text-accent">
                            Light 88%
                          </div>
                          <div className="rounded-xl bg-secondary px-2 py-2 text-[11px] font-semibold text-secondary-foreground">
                            Calm 94%
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary rounded-2xl cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4 text-primary-foreground" />
                          <span className="text-sm font-medium text-primary-foreground">
                            Remix
                          </span>
                        </motion.div>
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          className="flex-1 flex items-center justify-center gap-2 py-3 bg-secondary rounded-2xl cursor-pointer"
                        >
                          <span className="text-sm font-medium text-secondary-foreground">
                            Talk to DecoBot
                          </span>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-3/4 h-20 bg-gradient-to-b from-foreground/5 to-transparent blur-2xl rounded-full" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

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
          <span className="text-xs font-medium tracking-widest uppercase">
            Scroll
          </span>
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
  );
}
