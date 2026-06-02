import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldAlert, BrainCircuit, Activity, ArrowRight, ShieldCheck, 
  Cpu, BellRing, Globe, HeartPulse, AlertOctagon, Wind, 
  BarChart3, Users, Calculator, Info
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  const [ppmValue, setPpmValue] = useState<number>(400);

  // Kalkulator Logic
  const getRiskLevel = (ppm: number) => {
    if (ppm <= 400) return { level: "Aman", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20", risk: "Tidak ada risiko kesehatan.", action: "Pertahankan sirkulasi udara saat ini." };
    if (ppm <= 800) return { level: "Sedang", color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20", risk: "Penurunan konsentrasi, sedikit pengap.", action: "Buka sebagian ventilasi atau jendela." };
    if (ppm <= 1200) return { level: "Waspada", color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20", risk: "Pusing ringan, mual, kelelahan.", action: "Segera nyalakan exhaust fan & buka semua jendela." };
    return { level: "Bahaya (Silent Killer)", color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20", risk: "Keracunan fatal, hipoksia, kerusakan organ.", action: "Evakuasi area segera & matikan sumber api!" };
  };

  const riskInfo = getRiskLevel(ppmValue);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-emerald-500/30 overflow-hidden">
      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute top-[40%] -right-[20%] w-[40%] h-[40%] rounded-full bg-emerald-500/5 blur-[120px]" />
      </div>

      {/* Navbar */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
            <Activity className="w-5 h-5 text-emerald-400" />
          </div>
          <span className="text-xl font-bold tracking-tight">CarbonSense</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <a href="#urgensi" onClick={(e) => { e.preventDefault(); document.getElementById('urgensi')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-emerald-400 transition-colors">Urgensi</a>
          <a href="#solusi" onClick={(e) => { e.preventDefault(); document.getElementById('solusi')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-emerald-400 transition-colors">Solusi</a>
          <a href="#kalkulator" onClick={(e) => { e.preventDefault(); document.getElementById('kalkulator')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-emerald-400 transition-colors">Kalkulator</a>
        </div>
        <Link 
          to="/login"
          className="px-5 py-2.5 text-sm font-medium bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 hover:bg-emerald-500/10 rounded-full transition-all"
        >
          Masuk Dashboard
        </Link>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-32">
        {/* Hero Section */}
        <section className="text-center max-w-5xl mx-auto mb-32 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-medium uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4" />
              <span>Inovasi AIoT untuk Kesehatan Lingkungan</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-tight">
              Jembatan Keselamatan <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Kualitas Udara Hunian</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 mb-12 leading-relaxed max-w-3xl mx-auto">
              Menghubungkan teknologi sensor presisi dengan kecerdasan buatan untuk mendeteksi ancaman <i>Silent Killer</i> (Karbon Monoksida). Efisien, transparan, dan terukur demi melindungi keluarga dan industri rumahan Anda.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/login"
                className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-full transition-all flex items-center justify-center gap-2"
              >
                Mulai Pantau Sekarang <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>

          {/* Floating Stats on Hero (Like the reference) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-4 text-left"
          >
            <div className="p-6 bg-zinc-900/60 border border-zinc-800 rounded-3xl backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-2 text-zinc-400">
                <Globe className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold uppercase tracking-wider">Urgensi Global</span>
              </div>
              <p className="text-2xl font-bold text-white mb-1">4.3 Juta Jiwa</p>
              <p className="text-sm text-zinc-500">Meninggal per tahun akibat polusi udara dalam ruangan (Data WHO).</p>
            </div>
            <div className="p-6 bg-zinc-900/60 border border-zinc-800 rounded-3xl backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-2 text-zinc-400">
                <AlertOctagon className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold uppercase tracking-wider">Tingkat Bahaya</span>
              </div>
              <p className="text-2xl font-bold text-white mb-1">2-5x Lipat</p>
              <p className="text-sm text-zinc-500">Polusi dalam ruangan bisa lebih buruk daripada luar ruangan (Data EPA).</p>
            </div>
            <div className="p-6 bg-zinc-900/60 border border-zinc-800 rounded-3xl backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-2 text-zinc-400">
                <HeartPulse className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold uppercase tracking-wider">Risiko Balita</span>
              </div>
              <p className="text-2xl font-bold text-white mb-1">ISPA & Stunting</p>
              <p className="text-sm text-zinc-500">Korelasi langsung antara akumulasi CO dan gangguan tumbuh kembang.</p>
            </div>
          </motion.div>
        </section>

        {/* Realitas Kualitas Udara (Deep Dive Stats) */}
        <section id="urgensi" className="mb-32 pt-16">
          <div className="text-center mb-16">
            <span className="text-emerald-400 text-sm font-bold tracking-widest uppercase mb-2 block">Realitas Lingkungan</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Darurat Kualitas Udara <span className="text-red-400">Dalam Ruangan</span></h2>
            <p className="text-zinc-400 mt-4 max-w-2xl mx-auto">Krisis ini terjadi di setiap lapisan, dari skala industri hingga ke dapur rumah tangga terdekat kita.</p>
          </div>

          <div className="grid lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 p-8 bg-zinc-900/40 border border-zinc-800 rounded-[2rem]">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/10 text-red-400 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                <AlertOctagon className="w-3 h-3" /> Skala Ancaman
              </div>
              <h3 className="text-2xl font-bold mb-4">Silent Killer: <span className="text-emerald-400">Karbon Monoksida (CO)</span></h3>
              <p className="text-zinc-400 mb-8 leading-relaxed">
                Gas Karbon Monoksida tidak berwarna, tidak berbau, dan tidak berasa. Keberadaannya sangat sulit dideteksi oleh indera manusia. Di lingkungan rumah tangga dan UMKM, gas ini terakumulasi dari pembakaran tidak sempurna (kompor gas, tungku) dan diperparah oleh asap rokok di ruang tertutup.
              </p>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium">Asap Dapur Produksi (Risiko Tertinggi)</span>
                    <span className="text-emerald-400 font-bold">60%</span>
                  </div>
                  <div className="w-full bg-zinc-800 rounded-full h-2">
                    <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                  <p className="text-xs text-zinc-500 mt-2">Menyumbang mayoritas akumulasi CO harian di industri rumahan.</p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium">Asap Rokok Dalam Ruangan</span>
                    <span className="text-emerald-400 font-bold">30%</span>
                  </div>
                  <div className="w-full bg-zinc-800 rounded-full h-2">
                    <div className="bg-emerald-500 h-2 rounded-full opacity-70" style={{ width: '30%' }}></div>
                  </div>
                  <p className="text-xs text-zinc-500 mt-2">Mempercepat hipoksia jaringan, sangat berbahaya bagi perokok pasif (balita).</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="p-8 bg-zinc-900/40 border border-zinc-800 rounded-[2rem] h-full flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-bold uppercase tracking-wider mb-6 w-fit">
                  <Users className="w-3 h-3" /> Kelompok Rentan
                </div>
                <h3 className="text-xl font-bold mb-4">Pusat Gravitasi Risiko</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  Sebagai area dengan aktivitas tertinggi, "zona hunian" menjadi titik paling kritis. Tanpa ventilasi yang memadai, polutan menyebar (gas diffusion) ke ruang keluarga.
                </p>
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                  <span className="block text-xs text-zinc-500 uppercase tracking-wider mb-1">Dampak Fatal</span>
                  <span className="text-lg font-bold text-white">Hipoksia & Gagal Organ</span>
                  <p className="text-xs text-zinc-400 mt-2">Afinitas ikatan CO terhadap hemoglobin jauh lebih kuat dibandingkan oksigen, menghambat distribusi oksigen ke seluruh tubuh secara diam-diam.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Misi Kita Bersama (Quote & SDGs) */}
        <section className="mb-32 py-20 relative">
          <div className="absolute inset-0 bg-emerald-500/5 border-y border-emerald-500/10" />
          <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-300 text-sm font-medium mb-8">
              <Globe className="w-4 h-4 text-emerald-400" /> Misi Kita Bersama
            </div>
            <h2 className="text-3xl md:text-5xl font-serif italic mb-12 leading-tight">
              "CarbonSense mengubah ancaman <span className="text-emerald-400">tak kasat mata</span> yang tadinya menjadi <span className="text-red-400">risiko fatal</span> menjadi <span className="text-emerald-400">kesadaran preventif</span> yang berdampak nyata."
            </h2>
            <p className="text-zinc-400 mb-10">
              Bersama, kita wujudkan target SDGs Poin 3 (Kesehatan yang Baik dan Kesejahteraan) dan Poin 11 (Kota dan Pemukiman yang Berkelanjutan) di lingkungan kita.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex flex-col items-center justify-center w-24 h-24 bg-green-600 rounded-xl shadow-lg transform rotate-3 hover:rotate-0 transition-transform">
                <span className="text-3xl font-black text-white">3</span>
                <span className="text-[8px] font-bold text-white text-center leading-tight mt-1 px-2">GOOD HEALTH<br/>& WELL-BEING</span>
              </div>
              <div className="flex flex-col items-center justify-center w-24 h-24 bg-orange-500 rounded-xl shadow-lg transform -rotate-3 hover:rotate-0 transition-transform">
                <span className="text-3xl font-black text-white">11</span>
                <span className="text-[8px] font-bold text-white text-center leading-tight mt-1 px-2">SUSTAINABLE<br/>CITIES</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="solusi" className="mb-32 pt-16">
          <div className="text-center mb-16">
            <span className="text-emerald-400 text-sm font-bold tracking-widest uppercase mb-2 block">Solusi Kami</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">CarbonSense (CS)</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Inovasi sosial berbasis teknologi IoT dan Kecerdasan Buatan (AI) untuk masa depan kualitas udara yang lebih baik.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Activity className="w-6 h-6 text-emerald-400" />,
                title: "Deteksi Real-time",
                desc: "Sensor presisi tinggi (MQ-135 & SHT-30) memantau polutan dan kualitas udara secara terus-menerus tanpa henti."
              },
              {
                icon: <Cpu className="w-6 h-6 text-emerald-400" />,
                title: "Edge-to-Cloud AI",
                desc: "Event-driven trigger memastikan pengiriman data efisien hanya saat ambang batas bahaya terlewati, menghemat bandwidth."
              },
              {
                icon: <BrainCircuit className="w-6 h-6 text-emerald-400" />,
                title: "Intelligent Support",
                desc: "LLM (AI) menerjemahkan data teknis menjadi saran mitigasi praktis (misal: 'Buka jendela dapur sekarang')."
              },
              {
                icon: <BellRing className="w-6 h-6 text-emerald-400" />,
                title: "Keamanan 24/7",
                desc: "Alarm lokal (Buzzer) dan notifikasi instan ke perangkat Anda untuk respons darurat yang cepat dan tepat sasaran."
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-3xl hover:bg-zinc-800/40 transition-colors group"
              >
                <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/20 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold mb-3">{feature.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* How it Works Animation / Steps */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <span className="text-emerald-400 text-sm font-bold tracking-widest uppercase mb-2 block">Alur Kerja</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Transparansi dalam Setiap Langkah</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Sistem kami dirancang untuk kecepatan dan keamanan, memastikan peringatan dini sampai ke tangan yang tepat dalam kondisi terbaik.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { step: "01", icon: <Wind className="w-6 h-6 text-emerald-400" />, title: "Sensing & Deteksi", desc: "Alat mendeteksi akumulasi gas CO dari aktivitas memasak atau asap rokok di ruangan secara presisi." },
              { step: "02", icon: <Cpu className="w-6 h-6 text-emerald-400" />, title: "Processing & Validasi", desc: "Mikrokontroler memvalidasi data lokal. Jika bahaya, alarm berbunyi instan & data dikirim ke Cloud." },
              { step: "03", icon: <BrainCircuit className="w-6 h-6 text-emerald-400" />, title: "Actionable Insight", desc: "AI menganalisis situasi dan mengirimkan notifikasi serta instruksi keselamatan ke Dashboard Anda." }
            ].map((item, idx) => (
              <div key={idx} className="relative p-8 bg-zinc-900/40 border border-zinc-800 rounded-[2rem] overflow-hidden group hover:border-emerald-500/30 transition-colors">
                <div className="absolute -right-4 -top-4 text-8xl font-black text-zinc-800/30 group-hover:text-emerald-500/5 transition-colors z-0">
                  {item.step}
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center mb-6">
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Kalkulator Dampak (Interactive) */}
        <section id="kalkulator" className="mb-32">
          <div className="p-8 md:p-12 bg-zinc-900/60 border border-zinc-800 rounded-[3rem] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-emerald-500/5 to-transparent pointer-events-none" />
            
            <div className="grid lg:grid-cols-2 gap-12 relative z-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-zinc-800 rounded-full text-zinc-300 text-xs font-bold uppercase tracking-wider mb-6">
                  <Calculator className="w-4 h-4 text-emerald-400" /> Kalkulator Risiko
                </div>
                <h2 className="text-3xl font-bold tracking-tight mb-4">Simulasi Paparan CO</h2>
                <p className="text-zinc-400 mb-8 leading-relaxed">
                  Geser slider di bawah ini untuk melihat simulasi dampak kesehatan berdasarkan tingkat konsentrasi Karbon Monoksida (ppm) di ruangan Anda.
                </p>

                <div className="mb-8">
                  <div className="flex justify-between items-end mb-4">
                    <label className="text-sm font-medium text-zinc-300">Konsentrasi CO (ppm)</label>
                    <span className={`text-2xl font-black ${riskInfo.color}`}>{ppmValue} <span className="text-sm font-normal text-zinc-500">ppm</span></span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="2000" 
                    step="50"
                    value={ppmValue} 
                    onChange={(e) => setPpmValue(parseInt(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                  <div className="flex justify-between text-xs text-zinc-500 mt-2 font-mono">
                    <span>0</span>
                    <span>1000</span>
                    <span>2000+</span>
                  </div>
                </div>
              </div>

              <div className="bg-black/40 border border-zinc-800 rounded-3xl p-8 flex flex-col justify-center">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${riskInfo.bg} ${riskInfo.border} border mt-1`}>
                      <Activity className={`w-5 h-5 ${riskInfo.color}`} />
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Status Kualitas Udara</p>
                      <p className={`text-lg font-bold ${riskInfo.color}`}>{riskInfo.level}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-zinc-800 border border-zinc-700 mt-1">
                      <HeartPulse className="w-5 h-5 text-zinc-300" />
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Risiko Kesehatan</p>
                      <p className="text-sm text-zinc-300 leading-relaxed">{riskInfo.risk}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-zinc-800 border border-zinc-700 mt-1">
                      <Info className="w-5 h-5 text-zinc-300" />
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Rekomendasi Tindakan (AI)</p>
                      <p className="text-sm text-zinc-300 leading-relaxed">{riskInfo.action}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="text-center">
          <span className="text-emerald-400 text-sm font-bold tracking-widest uppercase mb-2 block">Dampak Nyata</span>
          <h2 className="text-3xl font-bold tracking-tight mb-12">Dipercaya oleh Industri Rumahan</h2>
          <div className="grid md:grid-cols-3 gap-6 text-left">
            {[
              { name: "Ibu Siti", role: "Pemilik Katering", text: "Sangat membantu! Dulu sering pusing saat masak pesanan besar, ternyata karena sirkulasi udara buruk. Sekarang ada CarbonSense yang mengingatkan." },
              { name: "Budi Santoso", role: "Pengrajin Rumahan", text: "Alarmnya responsif. AI-nya juga ngasih tau kapan harus buka ventilasi. Sangat worth it untuk keselamatan keluarga." },
              { name: "Keluarga Rahman", role: "Pengguna Rumah Tangga", text: "Desain alatnya ringkas dan dashboardnya gampang banget dipahami orang awam. Anak-anak jadi lebih aman dari asap." }
            ].map((testi, idx) => (
              <div key={idx} className="p-8 bg-zinc-900/30 border border-zinc-800 rounded-3xl hover:bg-zinc-900/60 transition-colors">
                <div className="flex text-emerald-400 mb-6">
                  {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                </div>
                <p className="text-sm text-zinc-300 mb-8 italic leading-relaxed">"{testi.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-zinc-500 font-bold">
                    {testi.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-sm">{testi.name}</p>
                    <p className="text-xs text-zinc-500">{testi.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-black pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Activity className="w-6 h-6 text-emerald-500" />
                <span className="text-2xl font-bold">CarbonSense</span>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
                Stop Wasting Health. Start Monitoring.<br/>
                Bersama kita wujudkan lingkungan hunian yang aman dan berkelanjutan untuk generasi masa depan Indonesia.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Navigasi</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Beranda</a></li>
                <li><a href="#urgensi" className="hover:text-emerald-400 transition-colors">Urgensi</a></li>
                <li><a href="#solusi" className="hover:text-emerald-400 transition-colors">Solusi & Fitur</a></li>
                <li><a href="#kalkulator" className="hover:text-emerald-400 transition-colors">Kalkulator Risiko</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Hubungi Kami</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li>Tim PKM-KC</li>
                <li>Universitas Telkom</li>
                <li>Bandung, Indonesia</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-zinc-600">
              &copy; 2026 CarbonSense IoT &bull; Precision Monitoring. All rights reserved.
            </p>
            <p className="text-xs text-zinc-600">
              Designed with purpose for PKM-KC 2026.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
