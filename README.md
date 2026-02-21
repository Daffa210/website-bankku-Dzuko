# Website Bank - BankKu

Website perbankan modern yang responsif dengan fitur lengkap untuk internet banking.

## 🌟 Fitur

### Halaman Utama (index.html)
- Hero section dengan animasi kartu kredit
- Layanan perbankan (Mobile Banking, Transfer, Investasi, dll)
- Statistik perusahaan
- Informasi tentang bank
- Form kontak
- Desain responsif untuk mobile dan desktop

### Halaman Login (login.html)
- Form login dengan validasi
- Toggle password visibility
- Login dengan Google & Facebook (UI only)
- Opsi "Ingat Saya"
- Link ke halaman registrasi

### Halaman Registrasi (register.html)
- Form pendaftaran lengkap
- Validasi password
- Konfirmasi password
- Checkbox syarat & ketentuan

### Dashboard (dashboard.html)
- Sidebar navigasi
- Ringkasan saldo (Rekening Utama, Tabungan, Investasi)
- Quick actions (Transfer, Pulsa, Listrik, dll)
- Grafik pengeluaran bulanan
- Riwayat transaksi terakhir
- Manajemen kartu
- Target tabungan dengan progress bar
- Notifikasi
- Pencarian transaksi

## 📁 Struktur File

```
website-bank/
├── index.html          # Halaman utama
├── login.html          # Halaman login
├── register.html       # Halaman registrasi
├── dashboard.html      # Halaman dashboard
├── styles.css          # Style utama
├── login.css           # Style untuk login & register
├── dashboard.css       # Style untuk dashboard
├── script.js           # JavaScript untuk halaman utama
├── dashboard.js        # JavaScript untuk dashboard
└── README.md           # Dokumentasi
```

## 🚀 Cara Menggunakan

1. **Buka website**: 
   - Double-click file `index.html` di browser
   - Atau jalankan dengan live server

2. **Login/Register**:
   - Klik tombol "Masuk" di navbar
   - Atau klik "Buka Rekening" untuk registrasi
   - Untuk demo, masukkan data apapun dan akan diterima

3. **Akses Dashboard**:
   - Setelah login, Anda akan diarahkan ke dashboard
   - Explore berbagai fitur yang tersedia

## 🎨 Fitur Desain

- **Gradient Modern**: Menggunakan gradient warna ungu dan biru
- **Animasi Smooth**: Transisi dan hover effects yang halus
- **Icons**: Font Awesome untuk icons profesional
- **Responsive**: Otomatis menyesuaikan dengan ukuran layar
- **Card Design**: Desain kartu modern untuk setiap section

## 💻 Teknologi

- **HTML5**: Struktur website
- **CSS3**: Styling dengan flexbox, grid, dan animasi
- **JavaScript**: Interaktivitas dan validasi
- **Font Awesome**: Icon library
- **LocalStorage**: Menyimpan status login

## 🔐 Keamanan (Demo)

⚠️ **PENTING**: Ini adalah website demo untuk tujuan pembelajaran.
- Password disimpan di localStorage (TIDAK AMAN untuk produksi)
- Tidak ada enkripsi
- Tidak ada koneksi ke backend/database
- Jangan gunakan password asli Anda

Untuk implementasi nyata, diperlukan:
- Backend server (Node.js, PHP, Python, dll)
- Database (MySQL, PostgreSQL, MongoDB, dll)
- HTTPS/SSL certificate
- Enkripsi password (bcrypt, etc)
- Authentication token (JWT)
- API security

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

## 🎯 Fitur JavaScript

1. **Form Validation**: Validasi input sebelum submit
2. **Toggle Password**: Show/hide password
3. **Smooth Scroll**: Navigasi smooth ke section
4. **Hamburger Menu**: Mobile navigation
5. **Animation on Scroll**: Elemen muncul saat di-scroll
6. **Chart Animation**: Grafik dengan animasi
7. **Number Animation**: Angka beranimasi saat load
8. **Local Storage**: Menyimpan data login

## 🌈 Color Scheme

```css
Primary Color: #0066cc
Secondary Color: #004080
Accent Color: #ff6b00
Dark Color: #1a1a1a
Light Color: #f8f9fa
```

## 📝 Customization

Untuk mengubah tampilan:

1. **Warna**: Edit variabel CSS di `:root` dalam `styles.css`
2. **Logo**: Ganti icon dan text di class `.logo`
3. **Content**: Edit teks di file HTML
4. **Gradient**: Ubah `linear-gradient()` di CSS

## 🐛 Known Issues

- Data tidak persisten (hilang saat clear browser data)
- Fitur social login hanya UI (tidak fungsional)
- Grafik menggunakan CSS (bukan chart library)
- Tidak ada validasi email/phone format yang ketat

## 🔄 Future Improvements

- [ ] Integrasi dengan backend API
- [ ] Real chart library (Chart.js/ApexCharts)
- [ ] Email verification
- [ ] Two-factor authentication
- [ ] Real-time notifications
- [ ] Transaction filters & export
- [ ] Dark mode toggle
- [ ] Multi-language support

## 📞 Support

Untuk bantuan atau pertanyaan, hubungi:
- Email: support@bankku.co.id (demo)
- Phone: 1500-BankKu (demo)

## 📄 License

Ini adalah project demo untuk pembelajaran. Silakan gunakan dan modifikasi sesuai kebutuhan Anda.

---

**Dibuat dengan ❤️ untuk pembelajaran web development**

## 🎓 Learning Points

Project ini cocok untuk belajar:
- HTML5 semantic structure
- CSS3 advanced features (Grid, Flexbox, Animations)
- JavaScript DOM manipulation
- Responsive web design
- Form validation
- LocalStorage API
- UI/UX design principles

Selamat belajar! 🚀
