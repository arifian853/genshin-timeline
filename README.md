# Teyvat Chronicle — Genshin Impact Lore Timeline

Selamat datang di **Teyvat Chronicle**! Ini adalah proyek antarmuka web *fan-made* interaktif yang mendokumentasikan catatan sejarah, era penting, dan kronologi lini masa dari dunia Genshin Impact. Proyek ini dibangun dengan fokus pada estetika majalah editorial premium (seperti Monocle atau Financial Times).

---

## 🛠️ Teknologi & Fitur Utama

### Tech Stack Frontend
- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (dengan kustomisasi sistem warna OKLch & variabel CDN Fonts)
- **Animasi**: [Framer Motion](https://www.framer.com/motion/) (untuk transisi kartu saat gulir masuk layar)
- **Ikon & Lambang**: [Lucide React](https://lucide.dev/) & Emblem Negara Genshin Resmi dimuat dari CDN Fandom Wiki
- **Tipografi**: Font keluarga **Lexend** (untuk display & tajuk) dan **Lexend Deca** (untuk tulisan tubuh) serta **Newsreader** (serif untuk kutipan)

### Fitur Interaktif
- **Penyaringan & Pengelompokan**: Kejadian dikelompokkan secara terstruktur berdasarkan 10 Era Sejarah Utama (*Old World*, *Archon War*, *Cataclysm*, dll.) dan diklasifikasikan berdasarkan sub-wilayah (Mondstadt, Liyue, Inazuma, dll.) untuk meminimalkan repetisi tag.
- **Pencarian Real-time**: Filter instan berdasarkan nama karakter, dewa, kata kunci sejarah, atau pertempuran.
- **Navigasi Dot Samping (RHS Tracker)**: Daftar titik penanda era yang terpasang di sisi kanan layar, melacak era mana yang sedang Anda baca secara otomatis menggunakan `IntersectionObserver`.
- **Mode Gelap (Dark Mode)**: Integrasi tema gelap otomatis yang ramah mata dengan mempertahankan estetika visual oklch yang harmonis.
- **Kutipan Editorial (Pullquote)**: Paragraf berupa kutipan cerita langsung diformat secara khusus menggunakan tipografi serif miring dengan pembatas aksen crimson.

---

## 📂 Manajemen Data & Proyek Belajar Scraping

Proyek ini dibangun terutama sebagai **sarana belajar dan demonstrasi teknik Web Scraping**. Data lini masa sejarah yang ditampilkan di antarmuka tidak ditulis secara manual, melainkan diekstrak secara otomatis dari halaman web luar.

### Sumber Data Resmi
Seluruh data mentah diambil langsung dari halaman kronologi wiki resmi:
🔗 **[Genshin Impact Wiki Fandom — Timeline](https://genshin-impact.fandom.com/wiki/Timeline)**

### Mekanisme Scraping & MCP
Aktivitas ekstraksi dan pembersihan data ini ditenagai oleh skrip Python yang terletak pada direktori:
👉 **[mcp/scrap_timeline.py](file:///d:/Projects/genshin-wiki-loremaster/mcp/scrap_timeline.py)**

Skrip ini dirancang untuk mempelajari konsep-konsep penjelajahan dokumen web:
1. **API Integration**: Memanggil data JSON MediaWiki terstruktur dari endpoint Fandom API menggunakan pustaka `httpx`.
2. **HTML Parsing & DOM Traversal**: Mengekstrak elemen paragraf dan tabel di dalam kontainer utama (`mw-parser-output`) menggunakan pustaka `BeautifulSoup`.
3. **Regex Data Cleansing**: Membersihkan penanda edit wikilink (`[edit]`) serta merapikan referensi catatan kaki menggunakan modul `re` (Regular Expression) bawaan Python.
4. **Data Export**: Menyimpan hasil penyaringan dalam format JSON bersih (`timeline_mentah.json`) yang siap diimpor oleh antarmuka klien Next.js.

---

## 🚀 Cara Menjalankan Proyek

Pastikan Anda telah memasang [Node.js](https://nodejs.org/) di perangkat Anda.

### 1. Pasang Dependensi
Masuk ke direktori frontend lalu jalankan instalasi:
```bash
npm install
```

### 2. Jalankan Mode Pengembangan (Dev Server)
Jalankan dev server lokal:
```bash
npm run dev
```
Setelah berjalan, buka [http://localhost:3000](http://localhost:3000) di browser Anda untuk melihat hasilnya.

### 3. Kompilasi Produksi (Production Build)
Untuk memverifikasi kebersihan kode TypeScript dan membuat build produksi yang dioptimalkan:
```bash
npm run build
```

---

## ⚖️ Penafian Hukum (Disclaimer)
*Teyvat Chronicle adalah proyek buatan penggemar (fan-made) yang bersifat non-komersial murni untuk kesenangan komunitas. Seluruh hak cipta visual, lambang negara, dan cerita sejarah Genshin Impact adalah milik **miHoYo (HoYoverse)**. Proyek ini tidak berafiliasi dengan atau didukung oleh HoYoverse.*
