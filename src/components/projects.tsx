"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Trophy, Cpu, Chrome, Headset } from "lucide-react";

const projects = [
  {
    id: "project-1",
    title: "AI-Driven UAV-Based System for Automatic Rice Weed Detection Using YOLOv11",
    icon: Cpu,
    award: "Best Thesis Award",
    description: "An advanced agricultural technology solution integrating drones and computer vision to automatically detect and map rice weeds, enhancing precision farming.",
    features: ["UAV Integration", "Computer Vision (YOLOv11)", "Weed Detection", "Mobile Interface", "Agricultural Mapping"],
    color: "bg-primary/10 border-primary/20",
    iconColor: "text-primary",
  },
  {
    id: "project-2",
    title: "Research Finder Chrome Extension",
    icon: Chrome,
    description: "A browser extension designed to accelerate academic research by allowing users to instantly retrieve relevant studies and filter citations based on highlighted text.",
    features: ["Highlight Text to Search", "Retrieve Relevant Studies", "Citation Filtering", "Research Assistance"],
    color: "bg-secondary/10 border-secondary/20",
    iconColor: "text-secondary",
  },
  {
    id: "project-3",
    title: "AI Support Assistant",
    icon: Headset,
    description: "An intelligent support agent built to streamline customer service operations by analyzing tickets and automating troubleshooting steps.",
    features: ["Jira Integration", "Ticket Analysis", "Automated Troubleshooting", "Metrics Dashboard"],
    color: "bg-accent/10 border-accent/20",
    iconColor: "text-accent",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6"
          >
            Featured Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-foreground/70 font-body"
          >
            A showcase of digital solutions blending Artificial Intelligence, UI/UX design, and complex problem-solving.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="group flex flex-col bg-surface rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-lg hover:border-primary/40 transition-all duration-300"
              >
                {/* Visual Header / Abstract Representation instead of image */}
                <div className={`h-48 w-full ${project.color} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-50" />
                  <Icon className={`w-24 h-24 ${project.iconColor} opacity-20 transform group-hover:scale-110 transition-transform duration-500`} />
                  <div className={`absolute w-40 h-40 rounded-full blur-3xl opacity-40 ${project.iconColor.replace('text-', 'bg-')}`} />
                </div>

                <div className="p-8 flex-grow flex flex-col">
                  {project.award && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 text-xs font-bold uppercase tracking-wider mb-4 border border-yellow-500/20 w-max">
                      <Trophy className="w-3.5 h-3.5" />
                      {project.award}
                    </div>
                  )}

                  <h3 className="text-xl font-heading font-bold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-foreground/70 font-body text-sm mb-6 flex-grow">
                    {project.description}
                  </p>

                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.features.map((feature, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-md bg-muted text-muted-foreground text-xs font-medium">
                          {feature}
                        </span>
                      ))}
                    </div>

                    <a href="#" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-accent transition-colors">
                      View Details
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
