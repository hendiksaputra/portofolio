"use client";

import { motion } from "framer-motion";
import { Check, Database, Globe, MessageCircle, ArrowRight } from "lucide-react";
import { servicePackages, formatPrice, siteConfig } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap = {
  globe: Globe,
  database: Database,
  message: MessageCircle,
};

export function PricingPackages() {
  return (
    <section id="paket" className="section-padding bg-surface">
      <div className="container-custom">
        <SectionHeading
          label="Paket Jasa"
          title="Layanan Utama Saya"
          description="Pilih paket yang sesuai kebutuhan bisnis Anda. Harga fleksibel menyesuaikan kompleksitas dan fitur yang dibutuhkan."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {servicePackages.map((pkg, index) => {
            const Icon = iconMap[pkg.icon];
            const waMessage = encodeURIComponent(
              `Halo, saya tertarik dengan ${pkg.name}: ${pkg.title}. Bisa diskusi lebih lanjut?`
            );

            return (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`relative flex flex-col rounded-2xl border p-6 transition-all hover:shadow-lg ${
                  pkg.featured
                    ? "border-accent bg-background shadow-lg shadow-accent/10 lg:scale-[1.02]"
                    : "border-border bg-background hover:border-accent/40"
                }`}
              >
                {pkg.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-semibold text-white">
                    Paling Populer
                  </span>
                )}

                <div className="mb-4 flex items-start justify-between">
                  <div
                    className={`rounded-xl p-3 ${
                      pkg.featured
                        ? "bg-accent text-white"
                        : "bg-accent/10 text-accent"
                    }`}
                  >
                    <Icon size={22} />
                  </div>
                  <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
                    {pkg.name}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-foreground">{pkg.title}</h3>

                <div className="mt-3">
                  <p className="text-2xl font-bold text-gradient">
                    {formatPrice(pkg.priceMin)}
                  </p>
                  <p className="text-sm text-muted">
                    hingga {formatPrice(pkg.priceMax)}
                  </p>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                  {pkg.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-success"
                      />
                      <span className="text-foreground/90">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {pkg.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={`${siteConfig.social.whatsapp}?text=${waMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
                    pkg.featured
                      ? "bg-accent text-white hover:bg-accent-dark hover:shadow-lg hover:shadow-accent/25"
                      : "border border-border text-foreground hover:border-accent hover:bg-surface-elevated"
                  }`}
                >
                  Konsultasi Paket
                  <ArrowRight size={16} />
                </a>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          * Harga estimasi dan dapat disesuaikan setelah diskusi kebutuhan proyek.
          Hubungi saya untuk penawaran detail.
        </p>
      </div>
    </section>
  );
}
