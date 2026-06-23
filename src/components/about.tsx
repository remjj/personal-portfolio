"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Sprout, BookOpen, Lightbulb, TrendingUp } from "lucide-react";

const timelineStages = [
  {
    id: "seed",
    title: "The Seed",
    icon: Sprout,
    description: "A deep-rooted passion for design and a love for innovation sparked my journey into the digital world.",
  },
  {
    id: "learning",
    title: "Growth & Learning",
    icon: BookOpen,
    description: "Graduated as a Computer Science major and Dean's Lister, cultivating strong fundamentals in software engineering.",
  },
  {
    id: "innovation",
    title: "Branching into Innovation",
    icon: Lightbulb,
    description: "Developed a strong passion for AI, UI/UX, and automation, focusing on human-centered problem solving.",
  },
  {
    id: "impact",
    title: "Creating Impact",
    icon: TrendingUp,
    description: "Building intelligent systems and automated workflows that deliver real-world value and meaningful experiences.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-surface relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6"
          >
            My Journey
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-foreground/70 font-body"
          >
            Like a tree growing from a seed, my career is a continuous journey of learning, adapting, and expanding. I blend human-centered design with intelligent automation to create solutions that matter.
          </motion.p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line connecting the timeline */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-secondary/20 to-accent/20 md:-translate-x-1/2" />

          {timelineStages.map((stage, index) => {
            const Icon = stage.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                className="relative flex items-start md:items-center mb-16 last:mb-0"
              >
                {/* Desktop Layout - Alternating sides */}
                <div
                  className={`hidden md:block w-1/2 pr-12 text-right ${
                    isEven ? "" : "order-2 pl-12 text-left pr-0"
                  }`}
                >
                  <h3 className="text-2xl font-heading font-bold text-primary mb-3">
                    {stage.title}
                  </h3>
                  <p className="text-foreground/80 font-body leading-relaxed">
                    {stage.description}
                  </p>
                </div>

                {/* Center Icon */}
                <div
                  className={`absolute left-0 md:relative md:left-auto md:mx-auto flex-shrink-0 w-14 h-14 rounded-full bg-surface border-4 border-background shadow-md flex items-center justify-center z-10 ${
                    isEven ? "" : "order-1"
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Mobile Layout (Text always on the right) */}
                <div className="md:hidden pl-20 w-full">
                  <h3 className="text-2xl font-heading font-bold text-primary mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-foreground/80 font-body leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
