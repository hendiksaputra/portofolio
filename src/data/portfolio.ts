export const siteConfig = {
  name: "Hendik Saputra",
  title: "Hendik Saputra — Full-Stack Developer & UI/UX Designer",
  description:
    "Senior Full-Stack Developer freelance dengan 15+ tahun pengalaman di PHP, Laravel, JavaScript, Next.js. Spesialis enterprise software, UI/UX design, dan automation.",
  url: "https://yourdomain.com",
  email: "hendiksaputra04@gmail.com",
  phone: "082150667834",
  location: "Indonesia",
  availability: "Tersedia untuk proyek freelance",
  social: {
    github: "https://github.com/hendiksaputra",
    linkedin: "https://linkedin.com/in/hendiksaputra",
    whatsapp: "https://wa.me/6282150667834",
  },
};

export const navLinks = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tentang", label: "Tentang" },
  { href: "#layanan", label: "Layanan" },
  { href: "#paket", label: "Paket" },
  { href: "#keahlian", label: "Keahlian" },
  { href: "#proyek", label: "Proyek" },
  { href: "#pengalaman", label: "Pengalaman" },
  { href: "#kontak", label: "Kontak" },
];

export const services = [
  {
    icon: "code",
    title: "Web Development",
    description:
      "Pembangunan aplikasi web modern dengan Laravel, Next.js, dan REST API. Dari MVP hingga enterprise-grade system.",
    tags: ["Laravel", "Next.js", "REST API", "MySQL"],
  },
  {
    icon: "palette",
    title: "UI/UX Design",
    description:
      "Desain antarmuka enterprise yang intuitif, accessible, dan konsisten. Wireframe, prototype, hingga design system.",
    tags: ["Figma", "Design System", "Prototyping", "UX Research"],
  },
  {
    icon: "cog",
    title: "Automation & Integration",
    description:
      "Otomasi workflow bisnis, integrasi sistem, scheduled jobs, dan pipeline data untuk efisiensi operasional.",
    tags: ["Cron Jobs", "API Integration", "Workflow", "CI/CD"],
  },
  {
    icon: "database",
    title: "Backend & Database",
    description:
      "Arsitektur backend yang scalable, optimasi query database, dan implementasi keamanan data enterprise.",
    tags: ["PHP", "MySQL", "Redis", "Queue"],
  },
];

export const servicePackages = [
  {
    id: "paket-1",
    name: "Paket 1",
    title: "Pembuatan Website Company Profile",
    priceMin: 2500000,
    priceMax: 5000000,
    description:
      "Website profesional untuk memperkenalkan perusahaan Anda secara online. Tampilan modern, responsif di semua perangkat, dan dilengkapi halaman profil, layanan, galeri, serta formulir kontak siap deploy.",
    features: [
      "Desain UI modern & mobile-friendly",
      "Halaman Beranda, Tentang, Layanan & Kontak",
      "Formulir kontak & integrasi WhatsApp",
      "Optimasi SEO dasar",
      "Gratis setup domain & hosting guidance",
    ],
    tags: ["Next.js", "Laravel", "Responsive", "SEO"],
    icon: "globe" as const,
    featured: false,
  },
  {
    id: "paket-2",
    name: "Paket 2",
    title: "Sistem CRUD Laravel",
    priceMin: 3000000,
    priceMax: 10000000,
    description:
      "Aplikasi web custom untuk mengelola data bisnis — tambah, ubah, hapus, dan cari data dengan mudah. Dilengkapi login admin, dashboard, pencarian, filter, dan export laporan sesuai kebutuhan operasional Anda.",
    features: [
      "Panel admin dengan role & hak akses",
      "CRUD lengkap + pencarian & filter",
      "Dashboard ringkasan data",
      "Export Excel / PDF",
      "Database MySQL & dokumentasi sistem",
    ],
    tags: ["Laravel", "MySQL", "Admin Panel", "REST API"],
    icon: "database" as const,
    featured: true,
  },
  {
    id: "paket-3",
    name: "Paket 3",
    title: "Integrasi WhatsApp API",
    priceMin: 1500000,
    priceMax: 5000000,
    description:
      "Hubungkan bisnis Anda dengan pelanggan melalui WhatsApp. Kirim notifikasi otomatis, balasan pesan, reminder transaksi, dan integrasikan ke sistem website atau aplikasi yang sudah berjalan.",
    features: [
      "Notifikasi otomatis (order, pembayaran, dll.)",
      "Auto-reply & template pesan",
      "Integrasi ke sistem existing",
      "Webhook & log riwayat pesan",
      "Setup API Gateway WhatsApp Business",
    ],
    tags: ["WhatsApp API", "Webhook", "Automation", "PHP"],
    icon: "message" as const,
    featured: false,
  },
];

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "JavaScript / TypeScript", level: 95 },
      { name: "Next.js / React", level: 92 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML / CSS", level: 95 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "PHP / Laravel", level: 98 },
      { name: "REST API Design", level: 95 },
      { name: "MySQL / Database", level: 92 },
      { name: "Redis / Queue", level: 85 },
    ],
  },
  {
    category: "Tools & Others",
    items: [
      { name: "Git / GitHub", level: 95 },
      { name: "Docker", level: 80 },
      { name: "Figma / UI Design", level: 88 },
      { name: "Automation / Scripting", level: 90 },
    ],
  },
];

export const projects = [
  {
    title: "Enterprise Document Distribution System",
    description:
      "Sistem distribusi dokumen enterprise dengan workflow approval, role-based access, dan tracking real-time untuk perusahaan skala menengah-besar.",
    cover: "document" as const,
    tags: ["Laravel", "MySQL", "Vue.js", "Redis"],
    category: "Enterprise",
    link: "#",
    github: "#",
  },
  {
    title: "Invoice & Billing Management",
    description:
      "Platform manajemen invoice dan billing terintegrasi dengan multi-department, automated reminders, dan laporan keuangan.",
    cover: "invoice" as const,
    tags: ["Laravel", "Next.js", "MySQL", "PDF"],
    category: "FinTech",
    link: "#",
    github: "#",
  },
  {
    title: "HR & Attendance Portal",
    description:
      "Portal HR dengan absensi digital, leave management, dan dashboard analytics untuk monitoring produktivitas tim.",
    cover: "hr" as const,
    tags: ["Next.js", "Laravel API", "Chart.js"],
    category: "HR Tech",
    link: "#",
    github: "#",
  },
  {
    title: "Workflow Automation Suite",
    description:
      "Suite otomasi workflow bisnis dengan scheduled tasks, email notifications, dan integrasi third-party API.",
    cover: "automation" as const,
    tags: ["PHP", "Cron", "API", "Docker"],
    category: "Automation",
    link: "#",
    github: "#",
  },
];

export const experiences = [
  {
    role: "Senior Full-Stack Developer",
    company: "Freelance & Enterprise Projects",
    period: "2015 — Sekarang",
    description:
      "Membangun dan memelihara aplikasi enterprise untuk berbagai klien. Fokus pada Laravel backend, Next.js frontend, dan integrasi sistem.",
    highlights: [
      "10+ proyek enterprise berhasil diselesaikan",
      "Arsitektur scalable untuk 1000+ concurrent users",
      "Mentoring junior developers",
    ],
  },
  {
    role: "UI/UX Designer & Developer",
    company: "Various Clients",
    period: "2012 — Sekarang",
    description:
      "Merancang dan mengimplementasikan UI/UX untuk software enterprise. Dari research hingga production-ready design system.",
    highlights: [
      "Design system untuk 5+ aplikasi enterprise",
      "Peningkatan user satisfaction 40%+",
      "Accessible design (WCAG 2.1)",
    ],
  },
  {
    role: "Automation Engineer",
    company: "Enterprise Automation",
    period: "2010 — Sekarang",
    description:
      "Mengembangkan solusi otomasi untuk workflow bisnis, integrasi API, dan pipeline data yang mengurangi pekerjaan manual hingga 70%.",
    highlights: [
      "Automated 50+ business workflows",
      "CI/CD pipeline implementation",
      "Third-party API integrations",
    ],
  },
];

export const stats = [
  { value: "15+", label: "Tahun Pengalaman" },
  { value: "50+", label: "Proyek Selesai" },
  { value: "30+", label: "Klien Puas" },
  { value: "98%", label: "Tingkat Kepuasan" },
];
