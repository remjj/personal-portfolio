"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Paintbrush, Code2, Terminal, Bot, Briefcase } from "lucide-react";

const skillCategories = [
  {
    title: "Design",
    icon: Paintbrush,
    skills: ["Figma", "Wireframing", "Layout Design"],
    color: "from-emerald-400 to-teal-500",
  },
  {
    title: "Frontend",
    icon: Code2,
    skills: ["React", "React Native", "HTML", "CSS"],
    color: "from-primary to-secondary",
  },
  {
    title: "Programming",
    icon: Terminal,
    skills: ["Python", "C++"],
    color: "from-blue-400 to-indigo-500",
  },
  {
    title: "AI & Automation",
    icon: Bot,
    skills: ["AI Agents", "n8n", "Workflow Automation"],
    color: "from-accent to-emerald-400",
  },
  {
    title: "Productivity",
    icon: Briefcase,
    skills: ["Microsoft Office"],
    color: "from-slate-400 to-slate-500",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6"
          >
            Capabilities & Tools
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-foreground/70 font-body"
          >
            A curated stack of technologies and methodologies I use to cultivate ideas into functional, beautiful digital products.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="group bg-surface rounded-3xl p-8 border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 relative overflow-hidden"
              >
                {/* Subtle background gradient on hover */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br ${category.color} transition-opacity duration-500`}
                />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  
                  <h3 className="text-2xl font-heading font-bold text-foreground mb-6">
                    {category.title}
                  </h3>
                  
                  <ul className="space-y-3">
                    {category.skills.map((skill) => (
                      <li key={skill} className="flex items-center gap-3 text-foreground/80 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
