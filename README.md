# Kartu Ucapan Lebaran 2026

Kartu ucapan digital **Hari Raya Idul Fitri 1447 H / 2026** dengan desain pastel modern, efek partikel, animasi 3D, dan fitur personalisasi lewat URL. Sudah ada 3 halaman (cover, kartu, THR) serta form update konten.

> تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ

## Fitur

- **Desain Pastel Modern** — Nuansa pastel dengan glassmorphism lembut dan efek glow.
- **Animasi Partikel** — Latar belakang partikel dinamis memakai Canvas API.
- **3D Gyroscope / Mouse Tracking** — Kartu merespons gerakan mouse (desktop) dan sensor gyroscope (mobile).
- **Animasi Ketupat** — Tombol buka berbentuk ketupat SVG dengan animasi saat diklik.
- **Flash Transition** — Efek flash saat membuka kartu.
- **3 Halaman** — Cover, kartu ucapan, dan halaman THR.
- **Personalisasi via URL** — Nama, pesan, headline THR, link QRIS, dan nomor bisa diatur lewat URL.
- **Generate & Copy Link** — Form untuk bikin link personal lalu otomatis disalin.
- **Tombol Bagikan** — Share link (Web Share API + fallback copy).
- **Responsive Design** — Enak di mobile sampai desktop.
- **Font Kustom** — Menggunakan Google Fonts: _Plus Jakarta Sans_, _Fraunces_, dan _Amiri_.

## Demo

**Live Preview:** (isi sesuai link deploy kamu)

### Contoh URL dengan Personalisasi

```
index.html?dari=Faril&kepada=Keluarga%20Bekasi
```

### Parameter URL yang Tersedia

| Parameter      | Alias                 | Keterangan                       |
| -------------- | --------------------- | -------------------------------- |
| `dari`         | `nama`, `from`        | Nama pengirim kartu              |
| `kepada`       | `to`                  | Nama penerima kartu              |
| `judul`        | `title`               | Judul ucapan di kartu            |
| `pesan`        | `message`             | Pesan utama di kartu             |
| `thr_headline` | `thrTitle`            | Headline THR                     |
| `thr_pesan`    | `thrMessage`          | Pesan THR                        |
| `thr_qr`       | `qris`                | Link gambar QRIS                 |
| `thr_nomor`    | `nomor`               | Nomor/ID THR                     |

## Struktur Folder

```
Kartu-Ucapan-Lebaran-2026/
├── index.html                  # Halaman utama
├── README.md                   # Dokumentasi
└── resources/
    ├── css/
    │   └── style.css           # Stylesheet utama (animasi, glassmorphism, dll)
    ├── js/
    │   └── main.js             # Logika utama (partikel, 3D effect, URL parser, modal)
    ├── image/
    │   └── og-image.png        # Open Graph image untuk preview di sosial media
    └── favicon/
        ├── manifest.json       # Web App Manifest
        ├── favicon.ico         # Favicon
        └── ...                 # Icon berbagai ukuran (Android, Apple, MS)
```

## Teknologi

| Teknologi           | Kegunaan                                    |
| ------------------- | ------------------------------------------- |
| **HTML5**           | Struktur halaman & SEO meta tags            |
| **CSS3**            | Animasi, glassmorphism, gradient, keyframes |
| **JavaScript**      | Logika interaksi, Canvas API, gyroscope     |
| **Tailwind CSS v4** | Utility-first styling (via CDN)             |
| **jQuery 3.7.1**    | Manipulasi DOM & event handling             |
| **Google Fonts**    | Plus Jakarta Sans, Fraunces, Amiri          |
| **Canvas API**      | Animasi partikel latar belakang             |

## Tata Cara Instalasi Sendiri

### 1. Clone Repository

```bash
git clone https://github.com/FARILtau72/Kartu-Ucapan-Lebaran-2026.git
```

### 2. Buka di Browser

Cukup buka file `index.html` langsung di browser, atau gunakan Live Server di VS Code.

### 3. Kustomisasi Nama

Buat kartu personal dengan menambahkan parameter di URL:

```
index.html?dari=NamaMu&kepada=NamaTeman
```

### 4. Bagikan

Klik tombol **"Update Pesan"** di pojok kanan bawah, isi konten, lalu klik **"Simpan & Salin Link"** untuk menyalin link personal.

## Kustomisasi

Untuk mengubah konten atau tampilan kartu, edit file berikut:

- **Teks ucapan** → `index.html` (bagian `#glass-card`)
- **Warna & animasi** → `resources/css/style.css`
- **Logika & interaksi** → `resources/js/main.js`

## Author

**Faril Putra Pratama**

- GitHub: [FARILtau72](https://github.com/FARILtau72)

## Credits

- Pembuat pertama kali: [wafarifki/Kartu-Ucapan-Lebaran-2026](https://github.com/wafarifki/Kartu-Ucapan-Lebaran-2026)
- Modifikator: [FARILtau72](https://github.com/FARILtau72)

## Lisensi

Proyek ini dirilis di bawah lisensi MIT. Anda bebas menggunakan dan memodifikasinya.

---

<p align="center">
  <i>Selamat Hari Raya Idul Fitri 1447 H 🌙</i><br>
  <i>Taqabbalallahu Minna Wa Minkum — Mohon Maaf Lahir dan Batin</i>
</p>
