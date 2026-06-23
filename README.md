# Hendik Saputra — Portfolio

Portfolio profesional untuk freelance developer. Dibangun dengan Next.js 15, TypeScript, dan Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **Icons:** Lucide React

## Quick Start

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Kustomisasi Konten

Edit file `src/data/portfolio.ts` untuk mengubah:

- Nama, email, telepon, lokasi
- Link sosial media (GitHub, LinkedIn, WhatsApp)
- Layanan, keahlian, proyek, pengalaman
- Statistik dan deskripsi

## Deploy ke IDCloudHost

## Deploy ke Server

```bash
# Di server setelah git clone/pull
bash scripts/deploy-server.sh
```

Lihat [docs/deploy-github.md](docs/deploy-github.md) untuk panduan deploy dari GitHub.

Ringkasan:

1. Build aplikasi: `npm run build`
2. Upload ke server via SSH/SFTP
3. Install Node.js 20+ di server
4. Jalankan dengan PM2: `pm2 start npm --name portfolio -- start`
5. Setup Nginx reverse proxy ke port 3000
6. Aktifkan SSL via Let's Encrypt

## Struktur Proyek

```
src/
├── app/              # Next.js App Router
├── components/
│   ├── layout/       # Navbar, Footer
│   ├── sections/     # Hero, About, Services, dll
│   └── ui/           # Reusable UI components
└── data/
    └── portfolio.ts  # Semua konten portofolio
```

## License

Private — All rights reserved.
