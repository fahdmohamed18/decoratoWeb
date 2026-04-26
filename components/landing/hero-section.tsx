"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles, Star, WandSparkles } from "lucide-react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { type MouseEvent, useRef } from "react";

const stylePills = [
  "Calm Lighting",
  "Gallery Mood",
  "Soft Acoustics",
  "Natural Textures",
];

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.55], [1, 0.96]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.3 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.3 });

  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [9, -9]);
  const floatX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const floatY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const handleParallaxMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const yPos = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(yPos);
  };

  const resetParallax = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[radial-gradient(circle_at_20%_8%,hsl(var(--primary)/0.2),transparent_36%),radial-gradient(circle_at_84%_14%,hsl(var(--accent)/0.2),transparent_34%),linear-gradient(to_bottom,hsl(var(--background)),hsl(var(--background)),hsl(var(--secondary)/0.42))]"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-72 w-[140%] -translate-x-1/2 rounded-[100%] border border-primary/15 blur-[1px]" />
        <div className="absolute top-36 -left-28 h-56 w-56 rounded-full border border-accent/25" />
        <div className="absolute -bottom-20 right-10 h-72 w-72 rounded-full border border-primary/20" />

        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.2, 0.45, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-primary/35 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.15, 0.4, 0.15] }}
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
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-card/70 border border-border/60 backdrop-blur shadow-[0_10px_30px_-20px_hsl(var(--primary)/0.7)]"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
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
                  <span className="relative z-10 bg-gradient-to-r from-primary via-cyan-400 to-amber-400 bg-clip-text text-transparent">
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
                {stylePills.map((tag, index) => (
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
                  className="rounded-full px-10 py-7 text-lg border-2 border-border bg-background/60 text-foreground hover:bg-secondary font-semibold transition-all duration-300 group"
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
                    from 8K+ designers
                  </p>
                </div>
              </div>

              <div className="hidden sm:block w-px h-12 bg-border" />

              <div>
                <motion.p
                  className="text-3xl font-bold text-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  120K+
                </motion.p>
                <p className="text-sm text-muted-foreground">Design Renders</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
            onMouseMove={handleParallaxMove}
            onMouseLeave={resetParallax}
          >
            <motion.div
              style={{ x: floatX, y: floatY }}
              className="relative mx-auto max-w-md"
            >
              <motion.div
                initial={{ opacity: 0, x: -50, y: -50 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="absolute -left-5 sm:-left-8 top-20 z-20"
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
                        Style Remix
                      </p>
                      <p className="text-xs text-muted-foreground">
                        From one idea to many
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50, y: 50 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute -right-4 bottom-28 z-20"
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
                      <Sparkles className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">
                        Mood Sync
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Light-aware palettes
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.5 }}
                className="relative"
                style={{
                  transformStyle: "preserve-3d",
                  rotateX: tiltX,
                  rotateY: tiltY,
                }}
              >
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative rounded-[2.2rem] p-3 bg-card/75 border border-border/70 backdrop-blur-xl shadow-[0_35px_90px_-40px_rgba(0,0,0,0.45)]"
                >
                  <div className="rounded-[1.6rem] overflow-hidden aspect-[4/5] relative">
                    <Image
                      src="/hero-room.jpg"
                      alt="AI generated interior concept"
                      fill
                      className="object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-background/80 text-foreground backdrop-blur">
                        Prompt v2.4
                      </span>
                      <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-primary text-primary-foreground">
                        12 sec render
                      </span>
                    </div>

                    <div className="absolute left-4 right-4 bottom-4 rounded-2xl bg-background/70 backdrop-blur p-3 border border-border/60">
                      <p className="text-xs text-muted-foreground">
                        Scene Intelligence
                      </p>
                      <p className="text-sm text-foreground font-medium mt-1">
                        "Gallery apartment with warm walnut panels, low sofa
                        silhouette, and hidden strip lights."
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {["/gallery-1.jpg", "/gallery-2.jpg", "/gallery-3.jpg"].map(
                      (img) => (
                        <div
                          key={img}
                          className="relative rounded-xl overflow-hidden aspect-[4/3] border border-border/60"
                        >
                          <Image
                            src={img}
                            alt="Decorato concept"
                            fill
                            className="object-cover"
                          />
                        </div>
                      ),
                    )}
                  </div>
                </motion.div>

                <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 w-3/4 h-14 bg-gradient-to-b from-foreground/10 to-transparent blur-2xl rounded-full" />
              </motion.div>
            </motion.div>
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
