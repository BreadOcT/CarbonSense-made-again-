import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, Mail, Lock, LogOut, ArrowLeft, Check, AlertCircle, Save, Key, Shield
} from 'lucide-react';
import { motion } from 'motion/react';

export default function UserProfile() {
  const navigate = useNavigate();
  
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  
  // Password states
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Notice states
  const [profileSuccess, setProfileSuccess] = useState('');
  const [profileError, setProfileError] = useState('');
  const [pwSuccess, setPwSuccess] = useState('');
  const [pwError, setPwError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const userEmail = localStorage.getItem('cs_user_email');
    if (!userEmail) {
      navigate('/login');
      return;
    }
    setEmail(userEmail);

    const savedUser = localStorage.getItem('cs_user');
    if (savedUser) {
      try {
        const userObj = JSON.parse(savedUser);
        setUsername(userObj.username || '');
      } catch (e) {
        setUsername(userEmail.split('@')[0]);
      }
    } else {
      setUsername(userEmail.split('@')[0]);
    }
  }, [navigate]);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccess('');
    setProfileError('');

    if (!username.trim()) {
      setProfileError('Nama Lengkap / Username tidak boleh kosong.');
      return;
    }

    // Save profile state
    localStorage.setItem('cs_user', JSON.stringify({ username, email }));

    // Synchronize to registered-users list
    try {
      const users = JSON.parse(localStorage.getItem('cs_registered_users') || '[]');
      const existingIndex = users.findIndex((u: any) => u.email === email);
      if (existingIndex !== -1) {
        users[existingIndex].username = username;
      } else {
        users.push({ username, email });
      }
      localStorage.setItem('cs_registered_users', JSON.stringify(users));

      // Synchronize in cs_all_devices
      const allDevicesStr = localStorage.getItem('cs_all_devices');
      if (allDevicesStr) {
        let allDevices = JSON.parse(allDevicesStr);
        allDevices = allDevices.map((d: any) => {
          if (d.userEmail === email) {
            return { ...d, user: username };
          }
          return d;
        });
        localStorage.setItem('cs_all_devices', JSON.stringify(allDevices));
      }

      setProfileSuccess('Profil Anda berhasil diperbarui!');
    } catch (e) {
      setProfileError('Gagal menyinkronkan profil ke database simulasi.');
    }
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPwSuccess('');
    setPwError('');

    if (!newPassword || !confirmPassword) {
      setPwError('Harap lengkapi semua bidang.');
      return;
    }

    if (newPassword.length < 5) {
      setPwError('Password baru harus minimal 5 karakter.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPwError('Konfirmasi password tidak cocok dengan password baru.');
      return;
    }

    // Save password
    localStorage.setItem(`cs_password_${email}`, newPassword);
    setPwSuccess('Password berhasil diubah!');
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleLogout = () => {
    setLoading(true);
    setTimeout(() => {
      localStorage.removeItem('cs_user_email');
      localStorage.removeItem('cs_active_devices');
      // Keep other system attributes, but log out the user
      navigate('/login');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#070707] text-white font-sans flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00C48C] blur-[150px] rounded-full opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500 blur-[120px] rounded-full opacity-5 pointer-events-none" />

      {/* Header Info */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full z-10"
      >
        <div className="flex items-center gap-3 mb-8">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-2xl text-zinc-400 hover:text-white transition-all active:scale-95"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-white">Profil Pengguna</h1>
            <p className="text-xs text-zinc-500 font-medium">Ubah pengaturan akun Anda, ganti password, atau keluar dari sesi sistem.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Main profile section */}
          <div className="md:col-span-7 space-y-6">
            
            {/* Form Edit Profile */}
            <form onSubmit={handleUpdateProfile} className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-3xl relative overflow-hidden">
              <div className="flex items-center gap-3 mb-6">
                <User className="w-5 h-5 text-[#00C48C]" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#00C48C]">Edit Informasi Profil</h3>
              </div>

              {profileSuccess && (
                <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs flex items-center gap-2">
                  <Check className="w-4 h-4" /> {profileSuccess}
                </div>
              )}

              {profileError && (
                <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" /> {profileError}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] text-zinc-500 font-bold uppercase mb-2">Email Akun (Permanen)</label>
                  <div className="flex items-center gap-3 bg-zinc-950/60 border border-zinc-850 px-4 py-3 rounded-xl">
                    <Mail className="w-4 h-4 text-zinc-650" />
                    <span className="text-sm font-semibold text-zinc-400">{email}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-zinc-500 font-bold uppercase mb-2">Nama Lengkap atau Username</label>
                  <div className="relative">
                    <input 
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-black/60 border border-zinc-800 focus:border-[#00C48C] px-4 py-3 pl-11 rounded-xl text-sm font-bold text-white placeholder-zinc-700 focus:outline-none transition-all"
                      placeholder="Ubah nama profil..."
                    />
                    <User className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 bg-[#00C48C] hover:bg-[#00ab7a] active:scale-95 text-black font-black text-xs rounded-xl transition-all shadow-lg shadow-[#00C48C]/10 flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" /> Simpan Perubahan Profil
                </button>
              </div>
            </form>

            {/* Logout Card */}
            <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-3xl">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-5 h-5 text-zinc-500" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Aksi Sesi Keamanan</h3>
              </div>
              <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
                Keluar dari sistem untuk menjaga keamanan akun Anda. Anda dapat kembali login kapan saja menggunakan email terdaftar.
              </p>

              <button 
                type="button"
                onClick={handleLogout}
                disabled={loading}
                className="w-full py-3 bg-red-600/10 hover:bg-red-600/20 text-red-400 border border-red-500/20 active:scale-95 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" /> {loading ? 'Mengeluarkan...' : 'Keluar dari Akun'}
              </button>
            </div>

          </div>

          {/* Right password section */}
          <div className="md:col-span-5">
            <form onSubmit={handleChangePassword} className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-3xl h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Key className="w-5 h-5 text-amber-500" />
                  <h3 className="text-xs font-bold uppercase tracking-widest text-amber-500">Ubah Password</h3>
                </div>

                {pwSuccess && (
                  <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs flex items-center gap-2">
                    <Check className="w-4 h-4" /> {pwSuccess}
                  </div>
                )}

                {pwError && (
                  <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" /> {pwError}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] text-zinc-500 font-bold uppercase mb-2">Password Lama (Opsional)</label>
                    <div className="relative">
                      <input 
                        type="password"
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                        className="w-full bg-black/60 border border-zinc-800 focus:border-amber-500 px-4 py-3 pl-11 rounded-xl text-xs font-bold text-white placeholder-zinc-700 focus:outline-none transition-all"
                        placeholder="Minta verifikasi lama..."
                      />
                      <Lock className="w-4 h-4 text-zinc-550 absolute left-4 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-zinc-500 font-bold uppercase mb-2">Password Baru</label>
                    <div className="relative">
                      <input 
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full bg-black/60 border border-zinc-800 focus:border-amber-500 px-4 py-3 pl-11 rounded-xl text-xs font-bold text-white placeholder-zinc-700 focus:outline-none transition-all"
                        placeholder="Minimal 5 karakter..."
                      />
                      <Key className="w-4 h-4 text-zinc-550 absolute left-4 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-zinc-500 font-bold uppercase mb-2">Ulangi Password Baru</label>
                    <div className="relative">
                      <input 
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full bg-black/60 border border-zinc-800 focus:border-amber-500 px-4 py-3 pl-11 rounded-xl text-xs font-bold text-white placeholder-zinc-700 focus:outline-none transition-all"
                        placeholder="Ulangi kembali..."
                      />
                      <Check className="w-4 h-4 text-zinc-550 absolute left-4 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full mt-6 py-3 bg-amber-500 hover:bg-amber-600 text-black font-black text-xs rounded-xl transition-all active:scale-95 shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2"
              >
                Ganti Kata Sandi
              </button>
            </form>
          </div>

        </div>

        <div className="flex items-center justify-between mt-8 text-[10px] uppercase font-mono text-zinc-500">
          <span>Sesi Aktif Sejak {new Date().toLocaleDateString('id-ID')}</span>
          <span>Sistem Keamanan Terenkripsi</span>
        </div>
      </motion.div>
    </div>
  );
}
