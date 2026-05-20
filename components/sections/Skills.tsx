"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { skills } from "@/lib/data";

const categoryColors: Record<string, string> = {
  Frontend: "from-indigo-500 to-purple-500",
  Backend: "from-emerald-500 to-teal-500",
  "DevOps & Tools": "from-orange-500 to-amber-500",
  Design: "from-pink-500 to-rose-500",
};

const categoryBg: Record<string, string> = {
  Frontend: "bg-indigo-500/10 border-indigo-500/20 text-indigo-300",
  Backend: "bg-emerald-500/10 border-emerald-500/20 text-emerald-300",
  "DevOps & Tools": "bg-orange-500/10 border-orange-500/20 text-orange-300",
  Design: "bg-pink-500/10 border-pink-500/20 text-pink-300",
};

export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32 bg-[#0a0a0a]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-indigo-900/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Skills
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-lg">
            Technologies and tools I use to bring ideas to life — from pixel-perfect frontends to scalable backends.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((category, catIndex) => (
            <ScrollReveal key={category.category} delay={catIndex * 0.1}>
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all duration-300 h-full">
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={["w-1 h-8 rounded-full bg-gradient-to-b", categoryColors[category.category] || "from-indigo-500 to-purple-500"].join(" ")} />
                  <h3 className="text-lg font-bold text-white">{category.category}</h3>
                  <span className={["ml-auto text-xs font-medium px-2.5 py-1 rounded-full border", categoryBg[category.category] || "bg-indigo-500/10 border-indigo-500/20 text-indigo-300"].join(" ")}>
                    {category.items.length} skills
                  </span>
                </div>

                {/* Skills list */}
                <div className="space-y-3">
                  {category.items.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: catIndex * 0.1 + skillIndex * 0.05, duration: 0.4 }}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-medium text-white/80">{skill.name}</span>
                        <span className="text-xs text-white/40">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className={["h-full rounded-full bg-gradient-to-r", categoryColors[category.category] || "from-indigo-500 to-purple-500"].join(" ")}
                          initial={{ width: 0 }}
                          whileInView={{ width: skill.level + "%" }}
                          viewport={{ once: true }}
                          transition={{ delay: catIndex * 0.1 + skillIndex * 0.05 + 0.2, duration: 0.8, ease: "easeOut" }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Tech badges cloud */}
        <ScrollReveal className="mt-12" delay={0.2}>
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
            <p className="text-center text-sm text-white/40 mb-5 uppercase tracking-widest">Also familiar with</p>
            <div className="flex flex-wrap justify-center gap-2">
              {["Rust", "Python", "Django", "FastAPI", "Kubernetes", "Terraform", "Supabase", "PlanetScale", "tRPC", "Zod", "Jest", "Playwright", "Storybook", "Turborepo", "pnpm"].map((tech) => (
                <motion.span
                  key={tech}
                  className="px-3 py-1.5 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-indigo-500/40 hover:bg-indigo-500/10 transition-all duration-200 cursor-default"
                  whileHover={{ scale: 1.05, y: -1 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
