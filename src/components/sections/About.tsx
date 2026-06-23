"use client";

import { motion } from "framer-motion";
import { stats } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="tentang" className="section-padding bg-surface">
      <div className="container-custom">
        <SectionHeading
          label="Tentang Saya"
          title="Passionate Developer dengan Fokus Enterprise"
          description="Saya menggabungkan keahlian teknis mendalam dengan pemahaman bisnis untuk menghadirkan solusi software yang benar-benar memberikan dampak."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              <div className="aspect-square max-w-md overflow-hidden rounded-2xl border border-border bg-surface-elevated">
                <div className="flex h-full flex-col items-center justify-center p-8">
                  <div className="mb-6 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-dark text-5xl font-bold text-white">
                    HS
                  </div>
                  <p className="text-center text-lg font-semibold text-foreground">
                    Hendik Saputra
                  </p>
                  <p className="mt-1 text-center text-sm text-muted">
                    Full-Stack Developer & UI/UX Designer
                  </p>
                </div>
              </div>
              <div className="absolute -right-4 -bottom-4 -z-10 h-full w-full rounded-2xl border border-accent/20 bg-accent/5" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <p className="leading-relaxed text-muted">
              Sebagai senior programmer dengan pengalaman lebih dari 15 tahun, saya
              telah membangun berbagai aplikasi enterprise — mulai dari sistem
              distribusi dokumen, manajemen invoice, hingga portal HR dan workflow
              automation.
            </p>
            <p className="leading-relaxed text-muted">
              Keahlian saya tidak hanya di sisi teknis. Sebagai UI/UX designer, saya
              memastikan setiap aplikasi yang saya bangun tidak hanya powerful di
              backend, tetapi juga intuitif dan menyenangkan digunakan.
            </p>
            <p className="leading-relaxed text-muted">
              Saya juga berpengalaman dalam automation engineering — mengotomasi
              workflow bisnis yang repetitif sehingga tim Anda bisa fokus pada hal
              yang lebih strategis.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-background p-4 text-center"
                >
                  <p className="text-2xl font-bold text-gradient">{stat.value}</p>
                  <p className="mt-1 text-xs text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
