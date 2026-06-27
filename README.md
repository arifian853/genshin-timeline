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

Proyek ini dibangun sebagai **sarana belajar dan demonstrasi teknik Web Scraping**. Seluruh data sejarah lini masa yang Anda lihat di antarmuka tidak ditulis manual, melainkan diekstraksi otomatis dari web luar.

### Sumber Data Resmi
Seluruh data mentah diambil langsung dari halaman kronologi wiki resmi:
🔗 **[Genshin Impact Wiki Fandom — Timeline](https://genshin-impact.fandom.com/wiki/Timeline)**

### Kode Lengkap Skrip Scraping
Aktivitas ekstraksi dan pembersihan data ini ditenagai oleh skrip Python **[mcp/scrap_timeline.py](file:///d:/Projects/genshin-wiki-loremaster/mcp/scrap_timeline.py)** berikut ini:

```python
import httpx
from bs4 import BeautifulSoup
import json
import re

def scrape_genshin_timeline_api():
    url = "https://genshin-impact.fandom.com/api.php"
    
    params = {
        "action": "parse",
        "page": "Timeline",
        "format": "json",
        "disabletoc": 1
    }
    
    print(f"🚀 Menembus Fandom via API: {url}...")

    try:
        response = httpx.get(url, params=params, timeout=20.0)
        response.raise_for_status() 
        
        data = response.json()
        raw_html = data['parse']['text']['*']
        soup = BeautifulSoup(raw_html, "html.parser")
        
        # Masuk ke dalam kontainer utama parser fandom wiki
        content_div = soup.find("div", class_="mw-parser-output")
        if not content_div:
            content_div = soup
            
        timeline_data = []
        current_era = "Uncategorized"
        
        print("🔍 Membedah struktur lore...")
        
        for element in content_div.find_all(recursive=False):
            tag = element.name
            
            if tag in ['script', 'style', 'div', 'nav', 'figure']:
                continue
                
            text = element.get_text(strip=True, separator=" ")
            if not text:
                continue
                
            # Bersihkan karakter edit wikilink & anotasi yang merusak format
            text = re.sub(r'\[edit\]', '', text, flags=re.IGNORECASE)
            text = re.sub(r'\[\d+\]', '', text)
            text = re.sub(r'\[Note \d+\]', '', text)
            text = text.strip()
            
            if tag in ['h2', 'h3']:
                current_era = text
            elif tag in ['p', 'ul', 'table']:
                if len(text) > 15:
                    timeline_data.append({
                        "era": current_era,
                        "type": "tabel_data" if tag == 'table' else "paragraf",
                        "content": text
                    })

        output_file = "timeline_mentah.json"
        with open(output_file, "w", encoding="utf-8") as f:
            json.dump(timeline_data, f, ensure_ascii=False, indent=4)
            
        print(f"✅ Selesai! Berhasil mengekstrak {len(timeline_data)} blok informasi.")
        print(f"📂 File berhasil disimpan sebagai: {output_file}")

    except Exception as e:
        print(f"❌ Terjadi kesalahan: {e}")

if __name__ == "__main__":
    scrape_genshin_timeline_api()
```

### ⚡ Cara Setup & Menjalankan Menggunakan `uv` (Astral)
Proyek ini merekomendasikan penggunaan **[uv](https://github.com/astral-sh/uv)** (manajer proyek Python yang sangat cepat dari Astral) untuk mempercepat instalasi dependensi dan eksekusi skrip tanpa mengotori Python global Anda.

#### 1. Instalasi `uv`
Jika belum terpasang, pasang `uv` menggunakan shell perintah:
- **Windows (PowerShell)**:
  ```powershell
  powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
  ```
- **macOS / Linux**:
  ```bash
  curl -LsSf https://astral.sh/uv/install.sh | sh
  ```

#### 2. Cara Eksekusi Skrip
Terdapat dua metode untuk menjalankan skrip menggunakan `uv`:

- **Metode A: Sekali Jalan (Tanpa Perlu Setup Virtualenv)** — *Sangat Direkomendasikan!*
  `uv` akan membuat lingkungan temporer terisolasi secara otomatis, memasang dependensi, lalu mengeksekusi skrip:
  ```bash
  uv run --with httpx --with beautifulsoup4 scrap_timeline.py
  ```

- **Metode B: Membuat Lingkungan Virtual (`venv`)**
  Jika ingin membuat virtual environment lokal untuk pengembangan jangka panjang:
  ```bash
  # Membuat folder .venv
  uv venv
  
  # Aktifkan virtual environment
  # Windows (PowerShell):
  .venv\Scripts\activate
  # macOS / Linux:
  source .venv/bin/activate
  
  # Memasang dependensi
  uv pip install httpx beautifulsoup4
  
  # Jalankan skrip
  python scrap_timeline.py
  ```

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
