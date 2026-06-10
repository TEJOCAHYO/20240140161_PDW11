import React, { useState } from 'react';

// Data Array of Objects untuk Katalog Jasa & Destinasi Gunung
const PACKAGES_DATA = [
  {
    id: 1,
    name: 'Merbabu-Prau Leisure Trip',
    category: 'Jawa Tengah',
    price: 'Rp 450.000',
    duration: '2 Hari 1 Malam',
    image: 'https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=600&auto=format&fit=crop&q=60',
    desc: 'Paket santai yang sangat cocok bagi pendaki pemula. Sudah termasuk pengurusan Simaksi (perizinan), porter utama untuk logistik tim, peralatan memasak, konsumsi malam & sarapan, serta bonus dokumentasi foto premium di area sabana gunung.',
    features: ['Guide & Porter Logistik Tim', 'Alat Masak & Makan Komplit', 'Sesi Foto Dokumentasi Premium', 'Simaksi / Tiket Perizinan Masuk']
  },
  {
    id: 2,
    name: 'Slamet-Sumbing Summit Attack',
    category: 'Jawa Tengah / Jalur Ekstrem',
    price: 'Rp 650.000',
    duration: '3 Hari 2 Malam',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&auto=format&fit=crop&q=60',
    desc: 'Pendakian penuh tantangan fisik ke puncak tertinggi kedua di Pulau Jawa. Berfokus pada manajemen kekuatan fisik pendaki, navigasi malam, manajemen tenda camp kokoh tahan angin, serta kesiapan penuh peralatan First Aid standar medis.',
    features: ['Full-Service Camp Management', 'Sajian Menu Makanan Bergizi', 'Porter Carrier Perlengkapan', 'First Aid Kit Standar Medis']
  },
  {
    id: 3,
    name: 'Rinjani Lombok Expedition',
    category: 'Luar Daerah / Eksklusif',
    price: 'Rp 1.250.000',
    duration: '4 Hari 3 Malam',
    image: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=600&auto=format&fit=crop&q=60',
    desc: 'Eksplorasi mahakarya nusantara menuju Danau Segara Anak dan Puncak Tertinggi Rinjani. Sebagai teman privat perjalanan Anda, saya siap mengurus seluruh akomodasi lokal, perizinan, porter tim, hingga memandu Anda secara aman lahir dan batin.',
    features: ['Akomodasi Basecamp Eksklusif', 'Tenda Premium & Matras Tebal', 'Pemandu Jalur Multi-Language', 'Logistik Masak Komplit Kontinu']
  }
];

export default function App() {
  // State manajemen data input Formulir Sewa
  const [formData, setFormData] = useState({
    namaLengkap: '',
    nim: '',
    whatsapp: '',
    pilihanPaket: 'Merbabu-Prau Leisure Trip',
    tanggalPendakian: '',
    catatanMedis: ''
  });

  // State pelacak pop-up detail paket (Modal)
  const [selectedPackage, setSelectedPackage] = useState(null);
  
  // State visual notifikasi keberhasilan submit form
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Mengelola deteksi ketikan input form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Menangani fungsi klik tombol Kirim Pengajuan Form
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.namaLengkap || !formData.nim || !formData.whatsapp || !formData.tanggalPendakian) {
      alert('⚠️ Harap lengkapi Nama, NIM, No. WhatsApp, dan Tanggal Pendakian Anda!');
      return;
    }
    setIsSubmitted(true);
  };

  // Mengembalikan form ke keadaan kosong semula
  const handleResetForm = () => {
    setFormData({
      namaLengkap: '',
      nim: '',
      whatsapp: '',
      pilihanPaket: 'Merbabu-Prau Leisure Trip',
      tanggalPendakian: '',
      catatanMedis: ''
    });
    setIsSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-orange-500 selection:text-white">
      
      {/* ===== HEADER / NAVIGATION BAR ===== */}
      <nav className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-900 px-6 py-4 flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-orange-400 to-amber-200 bg-clip-text text-transparent flex items-center gap-2">
          <span>🏔️</span> SUMMITBUDDY
        </div>
        <div className="flex gap-6 text-sm font-medium text-slate-400">
          <a href="#profil" className="hover:text-orange-400 transition-colors">Tentang Saya</a>
          <a href="#layanan" className="hover:text-orange-400 transition-colors">Layanan Jasa</a>
          <a href="#booking" className="hover:text-orange-400 transition-colors">Formulir Sewa</a>
        </div>
      </nav>

      {/* ===== HERO BANNER SECTION ===== */}
      <header className="relative max-w-7xl mx-auto px-6 pt-16 pb-24 text-center space-y-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.08)_0,transparent_100%)] pointer-events-none" />
        <span className="inline-block text-xs font-bold tracking-widest text-orange-400 bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-full uppercase">
          Certified Mountain Companion
        </span>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-100 max-w-3xl mx-auto leading-tight">
          Jelajahi Puncak Tinggi Tanpa Rasa <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Khawatir Sendirian</span>
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Sewa jasa teman mendaki gunung privat profesional. Siap mengurus registrasi simaksi perizinan, mengelola manajemen logistik pangan kelompok, dan mendampingi petualanganmu secara aman dengan standar *safety first*.
        </p>
        <div className="pt-4">
          <a href="#booking" className="px-8 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl shadow-lg shadow-orange-500/20 transition-all transform hover:-translate-y-0.5">
            Booking Teman Mendaki 🏕️
          </a>
        </div>
      </header>

      {/* ===== BIODATA / PROFIL SECTION ===== */}
      <section id="profil" className="max-w-5xl mx-auto px-6 py-16 border-t border-slate-900">
        <h2 className="text-2xl md:text-3xl font-extrabold text-center text-slate-100 mb-12 tracking-tight">
          Profil Pemandu Petualangan
        </h2>
        <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row gap-8 items-center backdrop-blur-sm">
          <div className="w-32 h-32 md:w-44 md:h-44 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl flex items-center justify-center text-6xl shadow-inner shrink-0">
            ⛺
          </div>
          <div className="space-y-4 text-center md:text-left">
            <div>
              <h3 className="text-2xl font-bold text-slate-100">Tejo Cahyo Kuncoro</h3>
              <p className="text-orange-400 text-sm font-semibold tracking-wider mt-1">Adventure Enthusiast & Mountain Guide</p>
            </div>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Halo! Saya Tejo, seorang pendaki aktif yang berbasis di Yogyakarta. Bagi saya, mendaki bukan sekadar menaklukkan ketinggian bumi, melainkan perjalanan pulang mengenal batas diri sendiri. Berbekal pengalaman menjelajahi ragam jalur gunung Indonesia, saya mendedikasikan diri untuk menemani perjalanan privat Anda dengan suasana santai, edukatif, akrab, dan aman.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2">
              {['Navigasi Darat', 'Camp Management', 'P3K Lapangan', 'Fotografi Landscape'].map((skill, index) => (
                <span key={index} className="text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700/50 px-3 py-1 rounded-md">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== KATALOG PRODUK / LAYANAN JASA ===== */}
      <section id="layanan" className="max-w-7xl mx-auto px-6 py-16 border-t border-slate-900">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 tracking-tight">Pilihan Paket & Destinasi</h2>
          <p className="text-slate-400 text-xs">Klik pada kartu untuk melihat info lengkap rincian fasilitas terperinci</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PACKAGES_DATA.map((pkg) => (
            <div 
              key={pkg.id}
              onClick={() => setSelectedPackage(pkg)}
              className="bg-slate-900/50 border border-slate-900 rounded-xl overflow-hidden hover:border-orange-500/40 transition-all duration-300 group cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 bg-slate-800 overflow-hidden">
                  <img 
                    src={pkg.image} 
                    alt={pkg.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 text-[10px] font-bold text-orange-400 bg-slate-950/80 backdrop-blur-sm border border-orange-500/20 px-2 py-0.5 rounded-md uppercase tracking-wider">
                    {pkg.category}
                  </span>
                </div>
                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold text-slate-100 group-hover:text-orange-400 transition-colors">
                    {pkg.name}
                  </h3>
                  <p className="text-slate-400 text-xs line-clamp-3 leading-relaxed">
                    {pkg.desc}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0 flex justify-between items-center border-t border-slate-900 mt-4">
                <span className="text-xs text-slate-500 font-medium">Durasi: {pkg.duration}</span>
                <span className="text-sm font-extrabold text-orange-400">{pkg.price} <span className="text-[10px] font-normal text-slate-500">/pax</span></span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FORMULIR REGISTRASI SEWA JASA ===== */}
      <section id="booking" className="max-w-3xl mx-auto px-6 py-16 border-t border-slate-900">
        <h2 className="text-2xl md:text-3xl font-extrabold text-center text-slate-100 mb-4 tracking-tight">
          Formulir Pengajuan Sewa Jasa
        </h2>
        <p className="text-center text-slate-400 text-sm mb-10 max-w-md mx-auto">
          Silakan lengkapi rancangan pendakian Anda di bawah. Konfirmasi ketersediaan kuota jadwal akan dikirim via WhatsApp.
        </p>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="bg-slate-900/30 border border-slate-900 rounded-2xl p-6 md:p-8 space-y-6 backdrop-blur-sm">
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Nama Lengkap *</label>
                <input 
                  type="text" 
                  name="namaLengkap"
                  value={formData.namaLengkap}
                  onChange={handleInputChange}
                  placeholder="Nama sesuai KTP/KTM"
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Nomor Induk Mahasiswa (NIM) *</label>
                <input 
                  type="text" 
                  name="nim"
                  value={formData.nim}
                  onChange={handleInputChange}
                  placeholder="Masukkan NIM Anda"
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">No. WhatsApp Aktif *</label>
                <input 
                  type="tel" 
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleInputChange}
                  placeholder="Contoh: 081234567xxx"
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Tanggal Mulai Pendakian *</label>
                <input 
                  type="date" 
                  name="tanggalPendakian"
                  value={formData.tanggalPendakian}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Pilihan Paket Pendakian</label>
              <select 
                name="pilihanPaket"
                value={formData.pilihanPaket}
                onChange={handleInputChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-orange-500 transition-colors appearance-none"
              >
                {PACKAGES_DATA.map(p => (
                  <option key={p.id} value={p.name} className="bg-slate-950">{p.name} ({p.price})</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Riwayat Kesehatan / Catatan Medis (Jika Ada)</label>
              <textarea 
                name="catatanMedis"
                value={formData.catatanMedis}
                onChange={handleInputChange}
                placeholder="Tuliskan jika Anda memiliki riwayat penyakit asma, alergi suhu dingin ekstrem, hipotermia bawaan, cedera lutut bawaan, dsb."
                rows="3"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-orange-500 transition-colors resize-none"
              />
            </div>

            <button 
              type="submit"
              className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-colors shadow-lg shadow-orange-500/10 text-sm"
            >
              Kirim Formulir Pengajuan Perjalanan 🏔️
            </button>
          </form>
        ) : (
          /* TAMPILAN BERHASIL SUBMIT FORMULIR */
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-8 text-center space-y-4 max-w-xl mx-auto">
            <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-xl font-bold">✓</div>
            <h3 className="text-lg font-bold text-slate-100">Pengajuan Sewa Berhasil Terkirim!</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Halo Kak <strong>{formData.namaLengkap}</strong> (NIM: {formData.nim}), rencana pendakian Anda dengan paket <strong>{formData.pilihanPaket}</strong> pada tanggal <strong>{formData.tanggalPendakian}</strong> telah tercatat di sistem pendakian Tejo. Saya akan segera menghubungi Anda secara personal melalui WhatsApp ke nomor <strong>{formData.whatsapp}</strong> untuk sinkronisasi logistik tim.
            </p>
            <button 
              onClick={handleResetForm}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold rounded-lg transition-colors text-slate-300"
            >
              Buat Pengajuan Baru
            </button>
          </div>
        )}
      </section>

      {/* ===== KONTAK, ALAMAT & FOOTER AKADEMIK ===== */}
      <footer className="border-t border-slate-900 bg-slate-950 px-6 py-12 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 text-sm text-slate-400 mb-8">
          <div className="space-y-2">
            <h4 className="font-bold text-slate-200">Hubungi Kontak</h4>
            <p className="text-xs">Email Resmi Kampus:</p>
            <a href="mailto:tejo.cahyo.ft24@mail.umy.ac.id" class="text-orange-400 hover:underline font-semibold block">
              tejo.cahyo.ft24@mail.umy.ac.id
            </a>
          </div>
          <div className="space-y-2 md:text-end">
            <h4 className="font-bold text-slate-200">Lokasi / Alamat</h4>
            <p className="text-xs leading-relaxed text-slate-400">
              Jl. Anggrek, Geblagan, Tamantirto, Kec. Kasihan,<br />
              Kabupaten Bantul, Daerah Istimewa Yogyakarta 55183
            </p>
          </div>
        </div>

        <div className="text-center pt-6 border-t border-slate-900 text-xs text-slate-500 space-y-1">
          <p>&copy; 2026 · Tejo Cahyo Kuncoro | NIM_PDW11</p>
          <p>Kelas D · Program Studi Teknologi Informasi · Universitas Muhammadiyah Yogyakarta</p>
        </div>
      </footer>

      {/* ===== POP-UP MODAL DETAIL FASILITAS PAKET ===== */}
      {selectedPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl overflow-hidden shadow-2xl relative space-y-4 p-6">
            <h3 className="text-xl font-extrabold text-slate-100">{selectedPackage.name}</h3>
            <div>
              <h4 className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-2">Fasilitas yang Didapat:</h4>
              <ul className="space-y-2">
                {selectedPackage.features.map((feature, i) => (
                  <li key={i} className="text-sm text-slate-300 flex items-center gap-2">
                    <span className="text-orange-500">✔</span> {feature}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed border-t border-slate-800 pt-3">
              {selectedPackage.desc}
            </p>
            <button 
              onClick={() => setSelectedPackage(null)}
              className="w-full py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold rounded-xl transition-colors"
            >
              Tutup Rincian
            </button>
          </div>
        </div>
      )}
    </div>
  );
}