import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Database, Cpu, Check, ChevronRight, User } from 'lucide-react';
import { motion } from 'motion/react';

export default function SelectDevice() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [devices, setDevices] = useState<{id: string, status: string}[]>([]);
  const [selectedDevices, setSelectedDevices] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const storedEmail = localStorage.getItem('cs_user_email');
    if (!storedEmail) {
      navigate('/login');
      return;
    }
    setEmail(storedEmail);

    const storedUser = localStorage.getItem('cs_user');
    if (storedUser) {
      try {
        const userObj = JSON.parse(storedUser);
         setUsername(userObj.username || '');
      } catch (e) {
         setUsername(storedEmail.split('@')[0]);
      }
    } else {
      setUsername(storedEmail.split('@')[0]);
    }

    const allDevicesStr = localStorage.getItem('cs_all_devices');
    if (allDevicesStr) {
      try {
        const allDevices = JSON.parse(allDevicesStr);
        const myDevs = allDevices.filter((d: any) => d.userEmail === storedEmail);
        setDevices(myDevs.map((d: any) => ({ id: d.id, status: d.status })));
        
        // Auto-select all by default to let them have multiple active monitors
        setSelectedDevices(myDevs.map((d: any) => d.id));
      } catch (e) {
        console.error(e);
      }
    }
  }, [navigate]);

  const toggleDevice = (id: string) => {
    setSelectedDevices(prev => 
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    setErrorMsg('');

    if (!username.trim()) {
      setErrorMsg('Harap isi Nama Lengkap / Username terlebih dahulu agar Admin dapat mendaftarkan perangkat Anda dengan mudah.');
      return;
    }

    if (selectedDevices.length === 0) {
      setErrorMsg('Harap pilih minimal 1 perangkat monitor untuk dibuka di Dashboard.');
      return;
    }

    // Save user profile state
    localStorage.setItem('cs_user', JSON.stringify({ username, email }));

    // Synchronize to registered-users list
    const users = JSON.parse(localStorage.getItem('cs_registered_users') || '[]');
    const existingIndex = users.findIndex((u: any) => u.email === email);
    if (existingIndex !== -1) {
      users[existingIndex].username = username;
    } else {
      users.push({ username, email });
    }
    localStorage.setItem('cs_registered_users', JSON.stringify(users));

    // Proactively synchronize with registered devices in cs_all_devices
    const allDevicesStr = localStorage.getItem('cs_all_devices');
    if (allDevicesStr) {
      try {
        let allDevices = JSON.parse(allDevicesStr);
        allDevices = allDevices.map((d: any) => {
          if (d.userEmail === email) {
            return { ...d, user: username };
          }
          return d;
        });
        localStorage.setItem('cs_all_devices', JSON.stringify(allDevices));
      } catch (e) {
        console.error(e);
      }
    }

    localStorage.setItem('cs_active_devices', JSON.stringify(selectedDevices));
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#070707] text-white font-sans flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00C48C] blur-[120px] rounded-full opacity-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#00C48C] blur-[100px] rounded-full opacity-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl w-full z-10"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#00C48C]/10 border border-[#00C48C]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Database className="w-8 h-8 text-[#00C48C]" />
          </div>
          <h1 className="text-3xl font-black tracking-tighter mb-2">Pilih Perangkat Monitor</h1>
          <p className="text-zinc-400 text-sm">
            Tentukan perangkat CarbonSense aktif yang ingin Anda pantau di monitor saat ini.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 bg-red-600/10 border border-red-500/30 text-red-400 rounded-xl text-xs leading-relaxed">
            {errorMsg}
          </div>
        )}

        {/* Welcome Greeting Card */}
        <div className="p-6 bg-gradient-to-r from-zinc-900/60 to-zinc-950/40 border border-zinc-800 rounded-3xl mb-6 flex items-center justify-between shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#00C48C]/10 border border-[#00C48C]/20 flex items-center justify-center text-[#00C48C]">
              <User className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-zinc-400 font-medium">Selamat Datang Kembali,</p>
              <h2 className="text-xl font-bold text-white tracking-tight">{username || 'User'}</h2>
              <p className="text-[10px] text-zinc-500 font-mono mt-0.5">{email}</p>
            </div>
          </div>
          <div className="px-3 py-1 bg-[#00C48C]/10 border border-[#00C48C]/20 text-[#00C48C] text-[10px] font-black tracking-widest uppercase rounded-lg">
            TERDAFTAR
          </div>
        </div>

        {/* Devices list block */}
        <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-3xl mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Cpu className="w-5 h-5 text-[#00C48C]" />
              <h2 className="text-sm font-bold uppercase tracking-widest text-[#00C48C]">Perangkat Milik Anda</h2>
            </div>
            <span className="text-[10px] font-mono text-zinc-500">MAX: {devices.length} TERDAFTAR</span>
          </div>

          {devices.length === 0 ? (
            <div className="py-6 text-center">
              <Cpu className="w-10 h-10 text-zinc-700 mx-auto mb-3" />
              <p className="text-sm text-zinc-400 mb-4">Belum ada perangkat terdaftar atas email: <strong className="text-emerald-400">{email}</strong></p>
              <button 
                type="button"
                className="px-5 py-2 bg-zinc-800 hover:bg-zinc-700 font-bold rounded-lg transition-colors text-xs"
                onClick={() => {
                  localStorage.setItem('cs_purchase_status', 'pending');
                  alert("Permintaan pembelian perangkat dikirim ke Admin!");
                }}
              >
                Minta Pembelian Perangkat Baru
              </button>
            </div>
          ) : (
            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              <p className="text-xs text-zinc-400 mb-2">Pilih perangkat yang ingin Anda tampilkan sebagai monitor di Dashboard:</p>
              {devices.map(dev => (
                <div 
                  key={dev.id}
                  onClick={() => toggleDevice(dev.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    selectedDevices.includes(dev.id) 
                      ? 'bg-[#00C48C]/10 border-[#00C48C] shadow-[0_0_15px_rgba(0,196,140,0.05)]' 
                      : 'bg-black/60 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded flex items-center justify-center border ${
                      selectedDevices.includes(dev.id) ? 'bg-[#00C48C] border-[#00C48C]' : 'border-zinc-600 bg-transparent'
                    }`}>
                      {selectedDevices.includes(dev.id) && <Check className="w-3.5 h-3.5 text-black stroke-[3]" />}
                    </div>
                    <div>
                      <h4 className="font-bold font-mono text-sm text-emerald-400">{dev.id}</h4>
                      <p className="text-[10px] text-zinc-500">Status Alat: {dev.status}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] text-zinc-400 font-bold">Terhubung</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {devices.length > 0 && (
          <button 
            type="button"
            onClick={handleContinue}
            className="w-full py-4 bg-[#00C48C] hover:bg-[#00ab7a] active:scale-95 text-black font-black rounded-xl transition-all shadow-xl shadow-[#00C48C]/10 flex items-center justify-center gap-2"
          >
            Masuk ke Monitor Dashboard <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </motion.div>
    </div>
  );
}
