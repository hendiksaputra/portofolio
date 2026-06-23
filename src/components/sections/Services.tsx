"use client";

import { motion } from "framer-motion";
import { Code, Palette, Cog, Database } from "lucide-react";
import { services } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap = {
  code: Code,
  palette: Palette,
  cog: Cog,
  database: Database,
};

export function Services() {
  return (
    <section id="layanan" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Layanan"
          title="Apa yang Bisa Saya Bantu"
          description="Layanan freelance end-to-end — dari perencanaan, development, design, hingga deployment dan maintenance."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group rounded-2xl border border-border bg-surface p-6 transition-all hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5"
              >
                <div className="mb-4 inline-flex rounded-xl bg-accent/10 p-3 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-background px-2.5 py-1 text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
