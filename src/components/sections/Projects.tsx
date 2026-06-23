"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCover } from "@/components/ui/ProjectCover";

export function Projects() {
  return (
    <section id="proyek" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Portofolio"
          title="Proyek Terpilih"
          description="Beberapa proyek enterprise yang pernah saya kerjakan — menunjukkan kemampuan full-stack development dan UI/UX design."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group overflow-hidden rounded-2xl border border-border bg-surface transition-all hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5"
            >
              <div className="relative aspect-video overflow-hidden">
                <ProjectCover type={project.cover} title={project.title} />
                <span className="absolute top-4 left-4 z-20 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {project.category}
                </span>
                <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60" />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-background px-2.5 py-1 text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex gap-3">
                  <a
                    href={project.link}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-light"
                  >
                    <ExternalLink size={16} />
                    Lihat Detail
                  </a>
                  <a
                    href={project.github}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
                  >
                    <Github size={16} />
                    Source
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
