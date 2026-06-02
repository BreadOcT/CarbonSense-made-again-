import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BrainCircuit, ArrowLeft, Save } from 'lucide-react';
import { auth, db } from '../lib/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

export default function Settings() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState({
    lokasi: '',
    sirkulasi: '',
    kapasitas: '',
    polutan: [] as string[],
    rentan: ''
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      const user = auth.currentUser;
      if (user) {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists() && userDoc.data().profile) {
          setAnswers(userDoc.data().profile);
        }
      } else {
        const stored = localStorage.getItem('cs_ai_personality');
        if (stored) {
          try {
            const parsed = JSON.parse(stored);
            if (parsed && typeof parsed === 'object') {
              setAnswers(prev => ({
                ...prev,
                ...parsed,
                polutan: Array.isArray(parsed.polutan) ? parsed.polutan : (parsed.polutan ? [parsed.polutan] : [])
              }));
            }
          } catch (e) {
            console.error('Failed to parse stored configuration:', e);
          }
        }
      }
      setLoading(false);
    };
    fetchProfile();
  }, []);

  const handlePolutanChange = (val: string) => {
    setAnswers(prev => ({
      ...prev,
      polutan: prev.polutan.includes(val) 
        ? prev.polutan.filter(p => p !== val)
        : [...prev.polutan, val]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (user) {
      await updateDoc(doc(db, 'users', user.uid), {
        profile: answers
      });
    }
    localStorage.setItem('cs_ai_personality', JSON.stringify(answers));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <header className="flex items-center gap-4 mb-12">
          <Link to="/dashboard" className="p-2 hover:bg-zinc-800 rounded-xl transition-colors text-zinc-400 hover:text-white">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Pengaturan AI Personality</h1>
            <p className="text-sm text-zinc-400">Sesuaikan konteks lingkungan untuk analisis AI</p>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Q1 */}
          <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-3xl">
            <h3 className="text-lg font-bold mb-2">1. Lokasi Penempatan Ruangan</h3>
            <div className="space-y-2">
              {['Kamar Tidur', 'Ruang Keluarga / Ruang Tamu', 'Dapur / Ruang Makan', 'Ruang Kerja / Belajar', 'Lainnya'].map(opt => (
                <label key={opt} className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-800/50 cursor-pointer border border-transparent hover:border-zinc-700 transition-colors">
                  <input type="radio" name="lokasi" required value={opt} checked={answers.lokasi === opt} onChange={(e) => setAnswers({...answers, lokasi: e.target.value})} className="accent-emerald-500 w-4 h-4" />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Q2 */}
          <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-3xl">
            <h3 className="text-lg font-bold mb-2">2. Sirkulasi & Ventilasi Udara</h3>
            <div className="space-y-2">
              {[
                'Ruangan tertutup ber-AC (Jendela jarang/tidak pernah dibuka)',
                'Ada jendela yang rutin dibuka setiap hari',
                'Menggunakan sistem Exhaust Fan (Kipas penyedot udara)',
                'Ruangan semi-terbuka / tanpa pintu tertutup',
                'Lainnya'
              ].map(opt => (
                <label key={opt} className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-800/50 cursor-pointer border border-transparent hover:border-zinc-700 transition-colors">
                  <input type="radio" name="sirkulasi" required value={opt} checked={answers.sirkulasi === opt} onChange={(e) => setAnswers({...answers, sirkulasi: e.target.value})} className="accent-emerald-500 w-4 h-4" />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Q3 */}
          <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-3xl">
            <h3 className="text-lg font-bold mb-2">3. Kapasitas Hunian (Occupancy)</h3>
            <div className="space-y-2">
              {['1 - 2 Orang', '3 - 4 Orang', '5 Orang atau lebih', 'Jarang ditempati (Hanya ruang singgah)'].map(opt => (
                <label key={opt} className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-800/50 cursor-pointer border border-transparent hover:border-zinc-700 transition-colors">
                  <input type="radio" name="kapasitas" required value={opt} checked={answers.kapasitas === opt} onChange={(e) => setAnswers({...answers, kapasitas: e.target.value})} className="accent-emerald-500 w-4 h-4" />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Q4 */}
          <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-3xl">
            <h3 className="text-lg font-bold mb-2">4. Potensi Polutan Terdekat</h3>
            <div className="space-y-2">
              {[
                'Kompor gas / Peralatan masak',
                'Aktivitas merokok / Vape',
                'Asap kendaraan (Dekat garasi / pinggir jalan raya)',
                'Tidak ada sumber asap/gas yang dekat',
                'Lainnya'
              ].map(opt => (
                <label key={opt} className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-800/50 cursor-pointer border border-transparent hover:border-zinc-700 transition-colors">
                  <input type="checkbox" value={opt} checked={answers.polutan.includes(opt)} onChange={() => handlePolutanChange(opt)} className="accent-emerald-500 w-4 h-4 rounded" />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Q5 */}
          <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-3xl">
            <h3 className="text-lg font-bold mb-2">5. Kehadiran Kelompok Rentan</h3>
            <div className="space-y-2">
              {['Ya, ada Bayi / Balita', 'Ya, ada Lansia / Penderita Asma', 'Tidak ada'].map(opt => (
                <label key={opt} className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-800/50 cursor-pointer border border-transparent hover:border-zinc-700 transition-colors">
                  <input type="radio" name="rentan" required value={opt} checked={answers.rentan === opt} onChange={(e) => setAnswers({...answers, rentan: e.target.value})} className="accent-emerald-500 w-4 h-4" />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="pt-6 flex items-center gap-4">
            <button type="submit" className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
              <Save className="w-5 h-5" /> Simpan Perubahan
            </button>
            {saved && <span className="text-emerald-400 text-sm font-medium">Berhasil disimpan!</span>}
          </div>
        </form>
      </div>
    </div>
  );
}
