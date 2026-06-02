import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Activity, ShieldCheck, Wind, Eye, EyeOff } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email || !password) return;

    setLoading(true);
    setError('');

    // Simulate formatting error (Alternatif C)
    if (!email.includes('@')) {
      setTimeout(() => {
        setLoading(false);
        setError('Format email tidak valid. Harap periksa kembali.');
      }, 800);
      return;
    }

    // Simulasi Proses Backend
    setTimeout(() => {
      localStorage.setItem('cs_user', JSON.stringify({ username, email }));
      localStorage.setItem('cs_user_email', email); // Indicator that user is logged in
      
      const users = JSON.parse(localStorage.getItem('cs_registered_users') || '[]');
      if (!users.find((u: any) => u.email === email)) {
        users.push({ username, email });
        localStorage.setItem('cs_registered_users', JSON.stringify(users));
      }

      setLoading(false);
      navigate('/onboarding');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white font-sans">
      {/* Left Visual */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-zinc-900 items-center justify-center border-r border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,196,140,0.15)_0,transparent_70%)]" />
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#27272a 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.3 }} />
        
        <div className="relative z-10 p-12 max-w-lg">
          <div className="w-16 h-16 bg-[#00C48C]/10 rounded-2xl flex items-center justify-center mb-8 border border-[#00C48C]/20">
            <Activity className="w-8 h-8 text-[#00C48C]" />
          </div>
          <h2 className="text-5xl font-black tracking-tighter mb-6 leading-tight">Mulai Monitor <br/><span className="text-[#00C48C]">Udara Anda.</span></h2>
          <p className="text-zinc-400 text-lg leading-relaxed">
            Satu langkah lagi untuk melindungi keluarga Anda dari polusi udara dalam ruangan.
          </p>
          <div className="mt-12 grid grid-cols-2 gap-4 text-left">
            <div className="p-4 bg-black/40 rounded-2xl border border-zinc-800/50">
              <ShieldCheck className="w-6 h-6 text-[#00C48C] mb-2" />
              <p className="text-sm font-medium">Privasi Terjamin</p>
            </div>
            <div className="p-4 bg-black/40 rounded-2xl border border-zinc-800/50">
              <Wind className="w-6 h-6 text-[#00C48C] mb-2" />
              <p className="text-sm font-medium">Monitoring Akurat</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-[#0a0a0a]">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden flex items-center gap-3">
             <Activity className="w-8 h-8 text-[#00C48C]" />
             <h1 className="text-2xl font-bold tracking-tighter">CarbonSense</h1>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-bold tracking-tight mb-2">Buat Akun Baru</h2>
            <p className="text-zinc-400">Lengkapi data diri Anda untuk memulai.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-500 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">Nama Lengkap</label>
              <input 
                type="text" 
                required 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-[#00C48C] transition-colors" 
                placeholder="Nama Lengkap" 
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">Email</label>
              <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-[#00C48C] transition-colors" 
                placeholder="nama@email.com" 
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-4 pr-12 py-3 bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-[#00C48C] transition-colors" 
                  placeholder="••••••••" 
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className={`w-full py-4 bg-[#00C48C] hover:bg-[#00ab7a] text-black font-bold rounded-xl transition-all shadow-lg shadow-[#00C48C]/10 ${loading ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}`}
            >
              {loading ? 'Mendaftarkan...' : 'Daftar Sekarang'}
            </button>

            <p className="text-center text-sm text-zinc-400 mt-6">
              Sudah punya akun? <Link to="/login" className="text-[#00C48C] hover:underline font-medium">Masuk di sini</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
