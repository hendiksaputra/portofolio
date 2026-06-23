# Deploy Portfolio dari GitHub ke IDCloudHost

Deploy otomatis: push ke GitHub → pull di server → build → restart PM2.

## Arsitektur

| Aplikasi | Port | URL |
|----------|------|-----|
| P2H Kendaraan | 3001 | http://103.172.204.34:3001 |
| Portfolio | 3002 | http://103.172.204.34:3002 |

---

## Bagian 1: Push Proyek ke GitHub (sekali, di komputer lokal)

### 1. Buat repository baru di GitHub

1. Buka https://github.com/new
2. Nama repo: `portfolio` (atau `hendik-portfolio`)
3. Visibility: **Private** (disarankan) atau Public
4. **Jangan** centang "Add README" — repo kosong saja
5. Klik **Create repository**

### 2. Push kode dari komputer lokal

Jalankan di folder proyek (`D:\Project Portofolio\portofolio`):

```bash
git init
git add .
git commit -m "Initial commit: portfolio Next.js"
git branch -M main
git remote add origin https://github.com/hendiksaputra/portofolio.git
git push -u origin main
```

> Ganti URL `origin` sesuai username & nama repo GitHub Anda.

---

## Bagian 2: Setup Server (sekali, via SSH)

SSH ke server:

```bash
ssh hendiksaputra@103.172.204.34
```

### 1. Clone repository

```bash
git clone https://github.com/hendiksaputra/portofolio.git ~/portfolio
cd ~/portfolio
```

### 2. Deploy pertama kali

```bash
chmod +x scripts/deploy-server.sh
bash scripts/deploy-server.sh
```

### 3. Buka firewall port 3002 (jika perlu)

```bash
sudo ufw allow 3002/tcp
```

### 4. Verifikasi

```bash
pm2 status
curl http://127.0.0.1:3002
```

Buka browser: **http://103.172.204.34:3002**

---

## Bagian 3: Update Setelah Ada Perubahan

### Di komputer lokal — push perubahan:

```bash
git add .
git commit -m "Update portfolio content"
git push origin main
```

### Di server — deploy ulang:

```bash
ssh hendiksaputra@103.172.204.34
cd ~/portfolio
bash scripts/deploy-server.sh
```

---

## Clone dengan SSH (opsional, tanpa password)

Agar `git pull` di server tidak minta password setiap kali:

```bash
# Di server, generate SSH key
ssh-keygen -t ed25519 -C "hendiksaputra@server" -f ~/.ssh/id_ed25519 -N ""

# Tampilkan public key
cat ~/.ssh/id_ed25519.pub
```

Copy output → GitHub → **Settings → SSH and GPG keys → New SSH key**

Lalu clone dengan SSH:

```bash
git clone git@github.com:hendiksaputra/portofolio.git ~/portfolio
```

---

## Troubleshooting

| Masalah | Solusi |
|---------|--------|
| `git: command not found` | `sudo apt install git` |
| `npm: command not found` | Install Node.js 20+: `curl -fsSL https://deb.nodesource.com/setup_20.x \| sudo -E bash - && sudo apt install -y nodejs` |
| Build gagal: Failed to fetch Google Fonts | Server tidak bisa akses fonts.googleapis.com — proyek sudah pakai system fonts, pull ulang lalu deploy |
| Port 3002 sudah dipakai | `pm2 delete portfolio` lalu deploy ulang |
| Permission denied (git pull) | Setup SSH key atau gunakan Personal Access Token |

## Perintah Berguna

```bash
pm2 status              # Cek semua app (P2H + portfolio)
pm2 logs portfolio      # Lihat log portfolio
pm2 restart portfolio   # Restart manual
pm2 monit               # Monitor real-time
```
