# 🍀 Website Kejutan Ulang Tahun: Colorful Meadow & Message in a Bottle ✨

Website kejutan ulang tahun penuh warna (*vibrant & cheerful*) dengan tema **Frutiger Aero / Sunny Green Meadows** yang terinspirasi dari gambar referensi:
1. **Langit Biru Cerah & Padang Rumput Hijau (*Sunny Sky & Rolling Hills*)**: Pemandangan langit biru berawan putih mengapung, bukit rumput hijau segar bergelombang dengan bunga-bunga liar, *The Sims Green Plumbob* (berlian hijau menyala yang berputar 3D), semanggi keberuntungan 4 daun (*4-Leaf Lucky Clover* 🍀), dan tanda seru pop 3D merah `!!!`.
2. **Surat dalam Botol Kaca di Padang Rumput (*Message in a Bottle* 🍾📜)**:
   - Pengunjung disambut oleh botol kaca bening berkilau dengan sumbat gabus alami di atas padang rumput hijau.
   - Di dalam botol kaca terdapat gulungan surat kuno berpita merah, lengkap dengan label bertuliskan **TO: RATU KHANZA**.
   - Saat botol atau sumbat disentuh: sumbat gabus terlempar membal ke atas (*POP!*), gulungan surat meluncur keluar dari leher botol, dan lagu otomatis mulai diputar dengan *fade-in* lembut selama 2 detik!
3. **Kue Ulang Tahun Beneran Besar & Penuh Warna (Grand Colorful Cake 🎂)**:
   - Kue 3 tingkat berukuran besar (*grand scale*) dengan perpaduan warna cerah: lapisan atas *sky blue* dengan lelehan stroberi dan buah ceri, lapisan tengah kuning cerah dengan taburan meses pelangi, dan lapisan dasar merah muda stroberi.
   - Lilin-lilin tinggi berdiri gagah di atas kue.
4. **Simulasi Api Lilin Asli (*Live Canvas Flame Simulation* 🔥)**:
   - Simulasi fisika partikel api lilin hidup di atas HTML5 Canvas (inti biru-putih, tubuh api kuning keemasan, ujung api menari, percikan bara, dan cahaya api dinamis).
5. **Padamkan Menggunakan Kursor / Sapuan Jari 💨 (Tanpa Tombol!)**:
   - Tidak ada tombol tiup kaku!
   - Kursor mouse atau sentuhan jari berfungsi sebagai hembusan angin.
   - Saat kursor mendekati api, api meliuk tertiup angin kursor.
   - Begitu kursor menyapu/melewati api lilin, api padam seketika dan mengeluarkan kepulan asap putih realistis (*wispy smoke*) yang membubung ke atas!
6. **Momen Puncak Konfeti Pelangi & Kenaikan Volume**:
   - Begitu semua lilin padam ditiup kursor, ledakan meriam konfeti pelangi meluncur dari berbagai sudut, volume lagu otomatis naik lembut ke level *peak*, dan pesan ucapan selamat muncul.
7. **Surat Ucapan Penuh Warna (💌)**:
   - Desain surat dengan tipografi pop retro bergaris tepi hitam tebal (seperti *"Menfess Singfess"*), lambang The Sims Plumbob, dan tombol mencolok `"lihat kenangan kita 📸"`.
8. **Galeri Foto Polaroid & Lightbox (📸)**:
   - Foto polaroid dengan washi tape warna-warni dan jepitan kayu, miring acak halus, efek jatuh/mantul saat scroll, membesar dan lurus saat di-hover/tap, serta Lightbox modal (Next/Prev + *swipe* di HP).
9. **Pemutar Piringan Vinyl Retro (🎵)**:
   - Piringan hitam estetik berputar dengan jarum (*tonearm*), tombol play/pause, tombol mute tersimpan di `localStorage`, dan toleran error (disembunyikan otomatis jika audio belum ada).
10. **Cursor Trail**:
    - Jejak kilauan semanggi hijau 🍀, bintang kuning ⭐, dan hati pastel yang selalu aktif mengikuti kursor/sentuhan di semua halaman.

---

## 🚀 Cara Menjalankan

Cukup klik dua kali (double-click) file **`index.html`** untuk membukanya langsung di browser (Google Chrome, Safari, Edge, Firefox, dll). Tidak memerlukan server apa pun!

---

## ⚙️ Cara Kustomisasi lewat `config.js`

Buka file **`config.js`** untuk mengubah konten:

```javascript
// Nama penerima
recipientName: "Ratu Khanza",
nickname: "Khanza",

// Detail Botol Pesan
bottle: {
  tagTitle: "SPECIAL MESSAGE IN A BOTTLE 🍾",
  toLabel: "For: Ratu Khanza",
  hint: "Ketuk botol atau tarik sumbat gabus untuk membuka surat! 📜✨"
},

// Surat Ucapan
card: {
  title: "Happy Birthday, Ratu Khanza! 🎉✨",
  paragraphs: [
    "Paragraf pertama doa dan ucapan...",
    "Paragraf kedua...",
    "Bisa ditambah sesuai keinginan ❤️"
  ],
  sender: "With all the love & happiest wishes ✨🍀",
  galleryButtonText: "lihat kenangan kita 📸"
},

// Jumlah Lilin di Kue Besar
cake: {
  candleCount: 5,
  instruction: "Sapukan kursor atau jarimu ke atas api lilin untuk memadamkannya! 💨",
  wishMessage: "Make a wish, Khanza! Semoga semua impian dan cita-citamu terkabul! 🌈✨"
},

// Galeri Foto
gallery: {
  title: "Galeri Kenangan Kita 📸",
  subtitle: "Kumpulan momen penuh warna, tawa, dan cerita manis.",
  photos: [
    { src: "assets/photos/1.jpg", caption: "Pertama kali jalan bareng ☕" },
    { src: "assets/photos/2.jpg", caption: "Nonton bioskop bareng 🎬" }
  ]
},

// Lagu & Audio
audio: {
  src: "assets/audio/song.mp3",
  title: "Happy Birthday — For Ratu Khanza 🎵",
  initialVolume: 0.35,
  peakVolume: 0.75,
  fadeInDuration: 2.0
}
```

---

## 📁 Struktur File & Folder

```
birthday-surprise/
├── index.html            # Halaman utama (Botol Kaca di Padang Rumput + Kue Besar + Galeri)
├── style.css             # Desain Frutiger Aero langit cerah, bukit hijau, plumbob, pop retro
├── script.js             # Engine buka sumbat botol, simulasi api lilin canvas, tiup kursor, audio & lightbox
├── config.js             # Konfigurasi nama Ratu Khanza, ucapan, foto & audio
├── README.md             # Dokumentasi proyek
└── assets/
    ├── inspiration.jpg   # Gambar referensi tema Frutiger Aero
    ├── audio/
    │   └── song.mp3      # File musik latar
    └── photos/
        ├── 1.jpg         # Foto kenangan 1
        ├── 2.jpg         # Foto kenangan 2
        ├── 3.jpg         # Foto kenangan 3
        ├── 4.jpg         # Foto kenangan 4
        ├── 5.jpg         # Foto kenangan 5
        └── 6.jpg         # Foto kenangan 6
```
