# Panduan Upload ke Hosting

## Opsi 1: GitHub Pages (GRATIS & MUDAH)

### Langkah-langkah:

1. **Install Git** (jika belum ada)
   - Download dari: https://git-scm.com/

2. **Buat Repository di GitHub**
   - Buka https://github.com/
   - Klik "New Repository"
   - Nama: website-bankku (atau nama lain)
   - Centang "Public"
   - Klik "Create Repository"

3. **Upload ke GitHub**
   ```bash
   # Buka terminal/cmd di folder website-bank
   cd C:\Users\user\website-bank
   
   # Initialize git
   git init
   
   # Add semua file
   git add .
   
   # Commit
   git commit -m "Initial commit - Website BankKu"
   
   # Link ke repository (ganti USERNAME dan REPO_NAME)
   git remote add origin https://github.com/USERNAME/REPO_NAME.git
   
   # Push ke GitHub
   git branch -M main
   git push -u origin main
   ```

4. **Aktifkan GitHub Pages**
   - Di repository, klik "Settings"
   - Scroll ke "Pages"
   - Source: pilih "main" branch
   - Save
   - Website akan live di: https://USERNAME.github.io/REPO_NAME/

---

## Opsi 2: Netlify (PALING MUDAH)

### Cara 1: Drag & Drop (Tanpa Git)

1. Buka https://www.netlify.com/
2. Klik "Sign Up" (bisa pakai GitHub/Google)
3. Setelah login, klik "Add new site" > "Deploy manually"
4. **Drag & drop folder website-bank** ke area yang disediakan
5. SELESAI! Website langsung live

### Cara 2: Via GitHub

1. Push code ke GitHub (ikuti langkah Opsi 1)
2. Login Netlify dengan akun GitHub
3. Klik "New site from Git"
4. Pilih repository website-bankku
5. Klik "Deploy site"
6. SELESAI!

**Custom Domain di Netlify:**
- Domain Settings > Add custom domain
- Bisa pakai domain gratis: nama-anda.netlify.app
- Atau hubungkan domain berbayar

---

## Opsi 3: Vercel (Mirip Netlify)

1. Buka https://vercel.com/
2. Sign up dengan GitHub
3. Klik "Add New" > "Project"
4. Import repository dari GitHub
5. Klik "Deploy"
6. SELESAI!

---

## Opsi 4: Hosting cPanel (Niagahoster, Hostinger, dll)

### Langkah-langkah:

1. **Beli Hosting**
   - Pilih paket (biasanya Rp 10rb-50rb/bulan)
   - Pilih/beli domain (atau pakai subdomain gratis)

2. **Login cPanel**
   - Biasanya: namadomainanda.com/cpanel
   - Masukkan username & password dari email

3. **Upload File**
   
   **Cara A: File Manager**
   - Di cPanel, klik "File Manager"
   - Buka folder "public_html"
   - Klik "Upload"
   - Pilih semua file dari folder website-bank
   - Upload
   
   **Cara B: FTP (FileZilla)**
   - Download FileZilla: https://filezilla-project.org/
   - Di cPanel, buat akun FTP
   - Buka FileZilla:
     * Host: ftp.namadomainanda.com
     * Username: [dari cPanel]
     * Password: [dari cPanel]
     * Port: 21
   - Drag semua file ke folder public_html

4. **Akses Website**
   - Buka: https://namadomainanda.com
   - Website sudah live!

---

## Opsi 5: Firebase Hosting

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login Firebase**
   ```bash
   firebase login
   ```

3. **Init Project**
   ```bash
   cd C:\Users\user\website-bank
   firebase init hosting
   ```
   - Pilih/buat project
   - Public directory: ketik titik (.)
   - Single page: No
   - GitHub workflow: No

4. **Deploy**
   ```bash
   firebase deploy
   ```

5. Website live di: https://PROJECT_ID.web.app

---

## ⚠️ PENTING Sebelum Upload

### 1. Buat file .gitignore (jika pakai Git)
```
# File yang tidak perlu di-upload
.DS_Store
Thumbs.db
.vscode/
.idea/
node_modules/
```

### 2. Cek semua link
- Pastikan semua link relatif (tidak ada C:\Users\...)
- Ganti image dengan URL online atau placeholder

### 3. Optimasi
- Compress gambar (jika ada)
- Minify CSS/JS (opsional)

---

## 🎯 Rekomendasi Saya

**Untuk Demo/Portfolio:**
- ✅ **Netlify** atau **GitHub Pages** (GRATIS, mudah, cepat)

**Untuk Project Serius:**
- ✅ **Niagahoster** atau **Hostinger** (murah, support Indonesia)
- ✅ Domain .com (~Rp 150rb/tahun)

**Untuk Aplikasi Full-Stack (jika nanti ada backend):**
- ✅ **Vercel** (frontend) + **Railway/Heroku** (backend)
- ✅ **VPS** (Digital Ocean, Vultr, AWS)

---

## 📞 Butuh Bantuan?

Tanya saya langkah mana yang ingin Anda pakai, saya akan bantu detailnya! 😊

### Quick Links:
- GitHub: https://github.com/
- Netlify: https://www.netlify.com/
- Vercel: https://vercel.com/
- Niagahoster: https://www.niagahoster.co.id/
- Hostinger: https://www.hostinger.co.id/
