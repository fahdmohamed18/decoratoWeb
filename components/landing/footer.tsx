"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
} from "lucide-react";
import { motion } from "framer-motion";

const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Pricing", href: "#" },
      { label: "Download App", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press Kit", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "#" },
      { label: "Design Tips", href: "#" },
      { label: "Community", href: "#community" },
      { label: "Help Center", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "GDPR", href: "#" },
    ],
  },
];

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border/70 bg-[linear-gradient(to_bottom,hsl(var(--background)),hsl(var(--secondary)/0.5))]">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_16%,hsl(var(--primary)/0.16),transparent_34%),radial-gradient(circle_at_82%_84%,hsl(var(--primary)/0.12),transparent_30%)]" />
        <div className="absolute -top-10 right-0 h-80 w-80 rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-primary/10 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="pt-10"
        >
          <div className="rounded-3xl border border-border/70 bg-card/55 backdrop-blur px-6 py-6 flex flex-col lg:flex-row items-center justify-between gap-5">
            <div className="text-center lg:text-left">
              <p className="text-xs uppercase tracking-[0.18em] text-primary font-semibold">
                Next Experience
              </p>
              <p className="text-foreground font-semibold text-xl mt-1">
                Ready to design your next signature space?
              </p>
            </div>
            <Link
              href="#"
              className="rounded-2xl px-6 py-3 bg-primary text-primary-foreground font-semibold inline-flex items-center gap-2 hover:bg-primary/90 transition-colors"
            >
              Start free now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        <div className="py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 rounded-3xl border border-border/70 bg-card/55 backdrop-blur p-6 lg:p-7"
          >
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/logo.png"
                alt="Decorato Logo"
                width={160}
                height={56}
                className="h-14 w-auto"
              />
            </Link>

            <p className="text-muted-foreground leading-relaxed max-w-sm mb-7">
              We craft AI-powered interior journeys that feel cinematic,
              practical, and deeply personal for every room.
            </p>

            <div className="space-y-3 mb-7 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary" />
                <span>hello@decorato.app</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-primary" />
                <span>San Francisco, CA</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.08, duration: 0.35 }}
                  whileHover={{ y: -3 }}
                  className="w-10 h-10 rounded-xl border border-border bg-background/70 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="lg:col-span-5 rounded-3xl border border-border/70 bg-card/45 backdrop-blur p-6 lg:p-7"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {footerLinks.map((section, sectionIndex) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + sectionIndex * 0.08,
                  }}
                >
                  <h3 className="text-foreground font-semibold mb-4 text-sm uppercase tracking-wide">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
                        >
                          <span>{link.label}</span>
                          <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 rounded-3xl border border-border/70 bg-card/55 backdrop-blur p-6 lg:p-7"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-primary font-semibold mb-3">
              Weekly Insights
            </p>
            <h3 className="text-foreground font-semibold text-xl leading-tight mb-3">
              Get premium design ideas straight to your inbox.
            </h3>
            <p className="text-sm text-muted-foreground mb-5">
              One email per week. Curated trends, layouts, and real home
              makeovers.
            </p>

            <div className="relative mb-4">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-xl border border-border bg-background/80 pl-11 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-xl bg-primary text-primary-foreground font-semibold py-3 inline-flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
            >
              Subscribe
              <Send className="w-4 h-4" />
            </motion.button>

            <div className="mt-5 rounded-2xl border border-border/70 bg-background/70 px-4 py-3">
              <p className="text-xs text-muted-foreground">Current status</p>
              <p className="mt-1 text-sm font-medium text-foreground">
                All systems operational, 99.98% uptime
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-7 border-t border-border/70"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              2026 Decorato. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              {[
                { label: "Privacy", href: "#" },
                { label: "Terms", href: "#" },
                { label: "Cookies", href: "#" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
