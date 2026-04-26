"use client"

import Image from "next/image"
import { Heart, Bookmark, Eye, ArrowRight } from "lucide-react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"

const galleryItems = [
  {
    id: 1,
    image: "/gallery-1.jpg",
    title: "Modern Minimalist Living",
    style: "Minimalist",
    author: "Sarah M.",
    likes: 2453,
    views: 12500,
  },
  {
    id: 2,
    image: "/gallery-2.jpg",
    title: "Cozy Scandinavian Bedroom",
    style: "Scandinavian",
    author: "John D.",
    likes: 1892,
    views: 9800,
  },
  {
    id: 3,
    image: "/gallery-3.jpg",
    title: "Industrial Loft Kitchen",
    style: "Industrial",
    author: "Emma W.",
    likes: 3124,
    views: 15200,
  },
  {
    id: 4,
    image: "/gallery-4.jpg",
    title: "Bohemian Reading Nook",
    style: "Bohemian",
    author: "Mike R.",
    likes: 2087,
    views: 11400,
  },
  {
    id: 5,
    image: "/gallery-5.jpg",
    title: "Luxury Master Suite",
    style: "Luxury",
    author: "Lisa K.",
    likes: 4521,
    views: 21300,
  },
  {
    id: 6,
    image: "/gallery-6.jpg",
    title: "Japanese Zen Garden Room",
    style: "Japanese",
    author: "Tom H.",
    likes: 1756,
    views: 8900,
  },
]

function GalleryCard({ item, index }: { item: typeof galleryItems[0]; index: number }) {
  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.7, 
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="group"
    >
      <motion.div
        whileHover={{ y: -10 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-3xl overflow-hidden bg-card border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10"
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <motion.div
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-full"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Hover Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          >
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsLiked(!isLiked)}
                className={`p-4 rounded-full backdrop-blur-xl transition-all duration-300 ${
                  isLiked 
                    ? "bg-red-500 text-white" 
                    : "bg-background/80 text-foreground hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                <Heart className={`w-6 h-6 ${isLiked ? "fill-current" : ""}`} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsSaved(!isSaved)}
                className={`p-4 rounded-full backdrop-blur-xl transition-all duration-300 ${
                  isSaved 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-background/80 text-foreground hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                <Bookmark className={`w-6 h-6 ${isSaved ? "fill-current" : ""}`} />
              </motion.button>
            </div>
          </motion.div>

          {/* Style Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="absolute top-4 left-4"
          >
            <span className="px-4 py-2 bg-background/90 backdrop-blur-xl rounded-full text-sm font-semibold text-foreground border border-border/50">
              {item.style}
            </span>
          </motion.div>

          {/* AI Badge */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute top-4 right-4"
          >
            <span className="px-3 py-1.5 bg-primary/90 backdrop-blur-xl rounded-full text-xs font-semibold text-primary-foreground">
              AI Generated
            </span>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h3 className="font-bold text-foreground text-lg mb-1 group-hover:text-primary transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground">by {item.author}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Heart className={`w-4 h-4 ${isLiked ? "text-red-500 fill-red-500" : "text-primary"}`} />
              {(item.likes + (isLiked ? 1 : 0)).toLocaleString()}
            </span>
            <span className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              {(item.views / 1000).toFixed(1)}K
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function CommunitySection() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const x = useTransform(scrollYProgress, [0, 1], [0, -50])

  return (
    <section
      ref={containerRef}
      id="community"
      className="py-32 lg:py-40 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          style={{ x }}
          className="absolute top-1/4 -right-64 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]"
        />
        <motion.div
          style={{ x: useTransform(scrollYProgress, [0, 1], [0, 50]) }}
          className="absolute bottom-1/4 -left-64 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]"
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary border border-border mb-8"
          >
            <span className="text-sm font-semibold text-foreground tracking-wide">Community Showcase</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8 leading-tight"
          >
            Get Inspired by
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Amazing Creations
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Explore stunning AI-generated interior designs from our creative community around the world.
          </motion.p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item, index) => (
            <GalleryCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* View More */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              size="lg"
              className="rounded-full px-10 py-7 text-lg bg-foreground hover:bg-foreground/90 text-background font-semibold shadow-2xl shadow-foreground/20 transition-all duration-300 group"
            >
              <span className="flex items-center gap-2">
                Explore All Designs
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
