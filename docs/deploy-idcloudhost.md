# Deploy Portfolio ke IDCloudHost

> **Deploy dari GitHub?** Lihat panduan lengkap: [deploy-github.md](./deploy-github.md)

Panduan deploy manual (upload SFTP) aplikasi Next.js portfolio ke cloud server IDCloudHost.

## Deploy Bersamaan dengan Aplikasi Lain (Multi-App)

Contoh setup di server `103.172.204.34`:

| Aplikasi | Port | URL |
|----------|------|-----|
| P2H Kendaraan | 3001 | http://103.172.204.34:3001 |
| Portfolio | **3002** | http://103.172.204.34:3002 |

**Ya, portfolio bisa berjalan berdampingan di port 3002** tanpa mengganggu P2H di 3001. Setiap aplikasi Node.js berjalan independen di port masing-masing, dikelola PM2.

```bash
# Cek aplikasi yang sudah running
pm2 status

# Contoh output:
# │ p2h-app    │ online │ port 3001 │
# │ portfolio  │ online │ port 3002 │
```

Pastikan port 3002 terbuka di firewall (jika akses langsung via IP:port):

```bash
sudo ufw allow 3002/tcp
sudo ufw status
```

## Prasyarat

- Akun IDCloudHost dengan VPS/Cloud Server aktif
- Domain yang sudah diarahkan ke IP server
- Akses SSH ke server
- Node.js 20+ terinstall di server

## Langkah 1: Build Lokal

Di komputer lokal:

```bash
npm install
npm run build
```

Build menghasilkan output `standalone` di folder `.next/standalone/`.

## Langkah 2: Siapkan File untuk Upload

```bash
# Copy static files ke standalone
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
```

Atau gunakan script deploy:

```bash
bash scripts/prepare-deploy.sh
```

## Langkah 3: Upload ke Server

Upload folder `.next/standalone/` ke server, contoh ke `/var/www/portfolio/`:

```bash
# Via SCP dari lokal
scp -r .next/standalone/* user@your-server-ip:/var/www/portfolio/

# Atau via SFTP menggunakan FileZilla/WinSCP
```

Alternatif: clone dari Git di server:

```bash
ssh user@your-server-ip
cd /var/www
git clone https://github.com/your-repo/portfolio.git
cd portfolio
npm install
npm run build
```

## Langkah 4: Install Node.js di Server (jika belum)

```bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verifikasi
node -v
npm -v
```

## Langkah 5: Jalankan dengan PM2 (Port 3002)

PM2 menjaga aplikasi tetap berjalan dan restart otomatis.

### Opsi A — Standalone build (disarankan)

```bash
cd /var/www/portfolio

# Jalankan di port 3002
PORT=3002 HOSTNAME=0.0.0.0 pm2 start server.js --name portfolio

# Atau pakai ecosystem config (upload file ecosystem.config.cjs ke server)
pm2 start ecosystem.config.cjs
```

### Opsi B — Deploy dari source

```bash
cd /var/www/portfolio
pm2 start npm --name portfolio -- run start:prod
```

### Simpan & auto-start saat reboot

```bash
pm2 save
pm2 startup
```

### Verifikasi

```bash
pm2 status
pm2 logs portfolio --lines 50
curl http://127.0.0.1:3002
```

Akses dari browser: **http://103.172.204.34:3002**

## Langkah 6: Setup Nginx Reverse Proxy

Buat file konfigurasi Nginx:

```bash
sudo nano /etc/nginx/sites-available/portfolio
```

Isi dengan:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:3002;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Aktifkan site:

```bash
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## Langkah 7: SSL dengan Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Certbot akan otomatis mengonfigurasi HTTPS dan auto-renewal.

## Langkah 8: Firewall

```bash
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

## Update Aplikasi

```bash
cd /var/www/portfolio
git pull origin main
npm install
npm run build
pm2 restart portfolio
```

## Troubleshooting

| Masalah | Solusi |
|---------|--------|
| Port 3002 tidak bisa diakses | Cek `pm2 status`, pastikan portfolio running di port 3002 |
| 502 Bad Gateway | Pastikan Next.js berjalan di port 3002 (`curl http://127.0.0.1:3002`) |
| Konflik port dengan P2H | P2H pakai 3001, portfolio pakai 3002 — jangan sama |
| Static files tidak load | Copy `public/` dan `.next/static/` ke standalone |
| Memory error saat build | Tambah swap: `sudo fallocate -l 2G /swapfile` |

## Environment Variables (Opsional)

Buat `.env.local` jika diperlukan:

```env
# Contoh untuk analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## Monitoring

```bash
pm2 status          # Status aplikasi
pm2 logs portfolio  # Lihat logs
pm2 monit           # Monitor real-time
```
