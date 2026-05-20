"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { projects } from "@/lib/data";
import { ExternalLink, Code2 as Github, Star, ArrowRight } from 'lucide-react';
import Link from "next/link";

export function Projects() {
  const [showAll, setShowAll] = useState(false);
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const visible = showAll ? projects : [...featured, ...rest.slice(0, 2)];

  return (
    <section id="projects" className="relative py-24 md:py-32 bg-[#0f0f0f]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-indigo-900/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Projects
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Things I&apos;ve <span className="gradient-text">Built</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-lg">
            A selection of projects I&apos;m proud of — from SaaS platforms to open-source tools.
          </p>
        </ScrollReveal>

        {/* Featured projects */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {featured.map((project, i) => (
            <ScrollReveal key={project.slug} delay={i * 0.1}>
              <motion.div
                className="group relative rounded-2xl overflow-hidden bg-white/[0.03] border border-white/10 hover:border-indigo-500/40 transition-all duration-300 h-full flex flex-col"
                whileHover={{ y: -4 }}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/40 to-transparent" />
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-medium">
                    <Star size={10} className="fill-indigo-300" />
                    Featured
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs text-white/30 shrink-0 mt-1">{project.year}</span>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs font-medium rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-white/40">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-3">
                    <Link
                      href={"/projects/" + project.slug}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      Case Study <ArrowRight size={14} />
                    </Link>
                    <div className="flex items-center gap-2 ml-auto">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/50 hover:text-white border border-white/10 transition-all duration-200"
                        aria-label="GitHub"
                      >
                        <Github size={14} />
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/50 hover:text-white border border-white/10 transition-all duration-200"
                        aria-label="Live demo"
                      >
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Other projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {(showAll ? rest : rest.slice(0, 2)).map((project, i) => (
            <ScrollReveal key={project.slug} delay={i * 0.08}>
              <motion.div
                className="group rounded-2xl p-5 bg-white/[0.03] border border-white/10 hover:border-indigo-500/30 transition-all duration-300 h-full flex flex-col"
                whileHover={{ y: -3 }}
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors" aria-label="GitHub">
                      <Github size={14} />
                    </a>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors" aria-label="Live">
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
                <p className="text-white/50 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="px-2 py-0.5 text-xs rounded-full bg-white/5 border border-white/10 text-white/50">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Show more / GitHub CTA */}
        <ScrollReveal className="text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {!showAll && rest.length > 2 && (
              <motion.button
                onClick={() => setShowAll(true)}
                className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/10 hover:border-white/20 transition-all duration-200"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Show All Projects
              </motion.button>
            )}
            <motion.a
              href="https://github.com/alexrivera"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-colors duration-200"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Github size={16} />
              View GitHub Profile
            </motion.a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
