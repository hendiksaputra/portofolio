"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <section id="keahlian" className="section-padding bg-surface">
      <div className="container-custom">
        <SectionHeading
          label="Keahlian"
          title="Tech Stack & Kompetensi"
          description="Teknologi dan tools yang saya kuasai untuk membangun solusi enterprise yang handal."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {skills.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: groupIndex * 0.1 }}
              className="rounded-2xl border border-border bg-background p-6"
            >
              <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-accent-light">
                {group.category}
              </h3>
              <div className="space-y-5">
                {group.items.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm text-foreground">{skill.name}</span>
                      <span className="text-xs text-muted">{skill.level}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-surface-elevated">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-full rounded-full bg-gradient-to-r from-accent to-accent-light"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
