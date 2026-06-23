"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;

    const mailtoLink = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      `[Portfolio] ${subject}`
    )}&body=${encodeURIComponent(
      `Nama: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailtoLink;
    setStatus("sent");
    form.reset();
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section id="kontak" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Kontak"
          title="Mari Bekerja Sama"
          description="Punya proyek yang ingin dikerjakan? Kirim pesan dan saya akan merespons secepatnya."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 lg:col-span-2"
          >
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-foreground">
                Informasi Kontak
              </h3>
              <p className="mt-2 text-sm text-muted">
                Tersedia untuk proyek freelance remote maupun on-site di Indonesia.
              </p>

              <ul className="mt-6 space-y-4">
                <li className="flex items-center gap-3">
                  <div className="rounded-lg bg-accent/10 p-2.5 text-accent">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-muted">Email</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sm text-foreground hover:text-accent"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <div className="rounded-lg bg-accent/10 p-2.5 text-accent">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-muted">Telepon / WhatsApp</p>
                    <a
                      href={siteConfig.social.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-foreground hover:text-accent"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <div className="rounded-lg bg-accent/10 p-2.5 text-accent">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-muted">Lokasi</p>
                    <p className="text-sm text-foreground">{siteConfig.location}</p>
                  </div>
                </li>
              </ul>

              <a
                href={siteConfig.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-success/30 bg-success/10 px-4 py-3 text-sm font-medium text-success transition-colors hover:bg-success/20"
              >
                <MessageCircle size={18} />
                Chat via WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-surface p-6 lg:col-span-3"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm text-muted">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm text-muted">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className="mb-1.5 block text-sm text-muted">
                Subjek
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent"
                placeholder="Proyek Web Application"
              />
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="mb-1.5 block text-sm text-muted">
                Pesan
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full resize-none rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent"
                placeholder="Ceritakan tentang proyek Anda..."
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-dark disabled:opacity-60 sm:w-auto"
            >
              <Send size={18} />
              {status === "sending"
                ? "Mengirim..."
                : status === "sent"
                  ? "Email Client Dibuka!"
                  : "Kirim Pesan"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
