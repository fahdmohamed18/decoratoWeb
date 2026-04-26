"use client";

import {
  Wand2,
  MessageSquare,
  Users,
  User,
  ImageIcon,
  Heart,
  ArrowUpRight,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const features = [
  {
    icon: Wand2,
    title: "Text to Image",
    description:
      "Describe your dream room in words and watch AI transform it into stunning visuals.",
    image: "/gallery-1.jpg",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: ImageIcon,
    title: "Image to Image",
    description:
      "Upload a photo of any space and transform it with different styles and furniture.",
    image: "/gallery-2.jpg",
    color: "from-teal-500 to-cyan-500",
  },
  {
    icon: MessageSquare,
    title: "DecoBot Assistant",
    description:
      "Chat with our AI for personalized suggestions and answers to all your design questions.",
    image: "/gallery-3.jpg",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Users,
    title: "Community Gallery",
    description:
      "Explore thousands of AI-generated designs and get inspired by the creative community.",
    image: "/gallery-4.jpg",
    color: "from-blue-500 to-indigo-500",
  },
  {
    icon: Heart,
    title: "Like & Save",
    description:
      "Save your favorite designs and like posts from other creators.",
    image: "/gallery-5.jpg",
    color: "from-indigo-500 to-violet-500",
  },
  {
    icon: User,
    title: "Personal Profile",
    description:
      "Manage your designs, customize with dark mode, and switch between languages.",
    image: "/gallery-6.jpg",
    color: "from-violet-500 to-purple-500",
  },
];

export function FeaturesSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section
      ref={containerRef}
      id="features"
      className="py-32 lg:py-40 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_8%_10%,hsl(var(--primary)/0.1),transparent_32%),radial-gradient(circle_at_90%_90%,hsl(var(--accent)/0.12),transparent_36%)]" />
        <motion.div
          style={{ y }}
          className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px]"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]) }}
          className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px]"
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          aria-hidden
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-10 h-20 w-20 rounded-full border border-primary/25 bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur flex items-center justify-center"
        >
          <div className="h-8 w-8 rounded-full border border-primary/35" />
        </motion.div>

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
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-card/70 border border-border/70 backdrop-blur mb-8"
          >
            <span className="text-sm font-semibold text-foreground tracking-wide">
              Powerful Features
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8 leading-tight"
          >
            Everything You Need
            <br />
            <span className="bg-gradient-to-r from-primary via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
              in One App
            </span>
          </motion.h2>

          <div className="mx-auto mt-6 mb-8 h-1.5 w-40 rounded-full bg-gradient-to-r from-primary/20 via-primary to-accent/20" />

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            From AI-powered generation to community sharing, bring your interior
            design visions to life.
          </motion.p>
        </motion.div>

        {/* Features Grid - Bento Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative ${
                index === 0 || index === 3 ? "lg:col-span-2" : ""
              }`}
            >
              <motion.div
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`relative h-full rounded-3xl overflow-hidden bg-card/70 backdrop-blur border border-border/70 hover:border-primary/40 transition-colors duration-500 shadow-[0_20px_60px_-45px_hsl(var(--foreground)/0.6)] ${
                  index === 0 || index === 3 ? "min-h-[400px]" : "min-h-[350px]"
                }`}
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/80 via-cyan-500/80 to-emerald-500/80 opacity-70" />
                {/* Background Image */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-black/30" />
                </div>

                {/* Content */}
                <div className="relative z-10 h-full p-8 lg:p-10 flex flex-col">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl transition-shadow duration-500`}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Text Content */}
                  <div className="flex-1">
                    <div className="mb-3 inline-flex items-center rounded-full border border-border/70 bg-background/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground group-hover:text-background/75 group-hover:border-background/30 group-hover:bg-white/10 transition-colors duration-500">
                      {index % 2 === 0 ? "Studio Tool" : "Community Flow"}
                    </div>
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-background transition-colors duration-500 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground group-hover:text-background/80 transition-colors duration-500 leading-relaxed text-lg">
                      {feature.description}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center rounded-full border border-border/70 bg-background/60 px-3 py-1.5 text-xs font-semibold text-muted-foreground group-hover:text-background/80 group-hover:border-background/35 group-hover:bg-white/10 transition-colors duration-500 w-fit">
                    AI-enhanced workflow
                  </div>

                  {/* Arrow */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    className="mt-6 flex items-center gap-2 text-foreground group-hover:text-background transition-colors duration-500"
                  >
                    <span className="font-semibold">Learn more</span>
                    <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </motion.div>
                </div>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/15 to-transparent rounded-bl-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
