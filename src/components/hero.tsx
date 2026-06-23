"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Download, Mail } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background"
    >
      {/* Abstract Animated Background representing "Digital Tree / Leaves" */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Floating Particles/Leaves */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-secondary/20 rounded-full blur-md"
            style={{
              width: Math.random() * 60 + 20 + "px",
              height: Math.random() * 60 + 20 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5,
            }}
          />
        ))}

        {/* Abstract connection lines (Digital aspect) */}
        <svg
          className="absolute inset-0 w-full h-full opacity-20 dark:opacity-10 text-primary"
          xmlns="http://www.w3.org/2000/svg"
        >
          <motion.path
            d="M -100 500 Q 200 200 500 500 T 1200 500"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 3, ease: "easeInOut", delay: 0.5 }}
          />
          <motion.path
            d="M 200 800 Q 500 400 800 600 T 1500 200"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.5 }}
            transition={{ duration: 4, ease: "easeInOut", delay: 1 }}
          />
        </svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent font-medium text-sm mb-6 border border-accent/20"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Available for opportunities
          </motion.div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground leading-tight mb-6">
            Designing Experiences. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Building Intelligence.
            </span>{" "}
            <br />
            Solving Problems.
          </h1>

          <p className="text-lg md:text-xl text-foreground/80 font-body mb-8 max-w-lg leading-relaxed">
            I am <strong className="text-primary font-semibold">Relli Emmanuel Javier</strong>, a Computer Science graduate passionate about UI/UX, AI, Automation, and Human-Centered Technology.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 bg-primary text-surface px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-secondary/10 text-secondary border border-secondary/20 px-6 py-3 rounded-full font-medium hover:bg-secondary/20 transition-all hover:scale-105 active:scale-95"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 text-foreground/80 hover:text-primary px-4 py-3 rounded-full font-medium transition-colors"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </Link>
          </div>
        </motion.div>

        {/* Visual Element (Right Side) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="relative hidden md:block aspect-square max-w-md mx-auto w-full"
        >
          {/* Abstract representation of Nature x Tech */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl animate-pulse" />
          
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Core Node */}
            <motion.div
              className="w-32 h-32 rounded-full bg-primary/10 border border-primary/30 backdrop-blur-md flex items-center justify-center relative z-20"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-primary" />
              </div>
            </motion.div>

            {/* Orbiting UI/Data Elements */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute inset-0 z-10"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 15 + i * 5,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * -5,
                }}
              >
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-12 rounded-2xl bg-surface shadow-lg border border-border flex items-center justify-center"
                  style={{ transform: `rotate(-${360}deg)` }}
                >
                  {i === 0 && <div className="w-4 h-4 bg-secondary rounded-sm" />}
                  {i === 1 && <div className="w-4 h-4 bg-accent rounded-full" />}
                  {i === 2 && <div className="w-4 h-4 bg-primary rotate-45" />}
                </div>
              </motion.div>
            ))}
            
            {/* Concentric rings */}
            <div className="absolute inset-4 rounded-full border border-primary/10" />
            <div className="absolute inset-12 rounded-full border border-primary/20" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
