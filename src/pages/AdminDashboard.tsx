import React, { useState, useEffect } from 'react';
import { Activity, Cpu, Users, ArrowLeft, Plus, Code, QrCode, X, Copy, CheckCircle2, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';

interface Device {
  id: string;
  user: string;
  userEmail?: string;
  status: string;
  ppm: number | string;
  lastActive: string;
}

// ... unchanged firmware string ...
const TEMPLATE_SOURCE_CODE = `#include <WiFi.h>
#include <Firebase_ESP_Client.h>
#include <WiFiManager.h>

// Helper library wajib dari Firebase
#include "addons/TokenHelper.h"
#include "addons/RTDBHelper.h"

#define API_KEY "AIzaSyD421U8mdS4GT-E4ETxBkfz4A3VLgRtlFM"
#define DATABASE_URL "https://carbonsense-iot-default-rtdb.asia-southeast1.firebasedatabase.app"

FirebaseData fbdo;
FirebaseAuth auth;
FirebaseConfig config;

const int sensorPin = 34; // Pin Analog MQ135
const int buttonPin = 0;  // Pin untuk tombol BOOT bawaan ESP32

// Variabel untuk sistem Timer (Pengganti delay)
unsigned long previousMillis = 0;
const long interval = 2000; // Waktu jeda kirim data (2000 ms = 2 detik)

// Variabel untuk membaca durasi tombol ditekan
unsigned long buttonPressTime = 0;
bool isPressing = false;

void setup() {
  Serial.begin(115200);
  
  pinMode(sensorPin, INPUT);
  // Menggunakan resistor pull-up internal ESP32 untuk tombol
  pinMode(buttonPin, INPUT_PULLUP); 

  Serial.println("\\nMemulai sistem CarbonSense...");
  
  WiFiManager wm;
  
  // ESP32 mencoba menyambung ke WiFi yang dia ingat
  bool res = wm.autoConnect("Setup_CarbonSense");

  if(!res) {
    Serial.println("Gagal terhubung ke WiFi atau waktu tunggu habis. Restarting...");
    ESP.restart(); 
  } else {
    Serial.println("Yeay! Berhasil terhubung ke WiFi rumah!");
    Serial.print("Alamat IP: ");
    Serial.println(WiFi.localIP());
  }

  // Konfigurasi Firebase
  config.api_key = API_KEY;
  config.database_url = DATABASE_URL;

  if (Firebase.signUp(&config, &auth, "", "")) {
    Serial.println("Koneksi ke Firebase Siap!");
  } else {
    Serial.printf("Error Firebase: %s\\n", config.signer.signupError.message.c_str());
  }

  Firebase.begin(&config, &auth);
  Firebase.reconnectWiFi(true);
}

void loop() {
  // =========================================================
  // 1. LOGIKA TOMBOL RESET WIFI (Ditekan Tahan 3 Detik)
  // =========================================================
  if (digitalRead(buttonPin) == LOW) { 
    if (!isPressing) {
      isPressing = true;
      buttonPressTime = millis();
      Serial.println("Tombol terdeteksi! Tahan 3 detik untuk RESET WiFi...");
    } else {
      if (millis() - buttonPressTime > 3000) {
        Serial.println("\\n[PERINGATAN] Menghapus memori WiFi...");
        WiFiManager wm;
        wm.resetSettings();
        Serial.println("Memori WiFi bersih! Me-restart alat untuk masuk mode Setup...");
        delay(1000);
        ESP.restart();
      }
    }
  } else {
    isPressing = false; 
  }

  // =========================================================
  // 2. LOGIKA PEMBACAAN SENSOR & FIREBASE (Tanpa Delay)
  // =========================================================
  unsigned long currentMillis = millis();
  
  if (currentMillis - previousMillis >= interval) {
    previousMillis = currentMillis;

    int nilaiPPM = analogRead(sensorPin) * 0.75;
    String statusUdara = "aman"; 
    
    if (nilaiPPM > 1200) {
      statusUdara = "bahaya";
    }

    Serial.print("Nilai (PPM): ");
    Serial.print(nilaiPPM);
    Serial.print(" | Status: ");
    Serial.println(statusUdara);

    // Kirim ke Firebase
    if (Firebase.ready()) {
      Firebase.RTDB.setInt(&fbdo, "{{DEVICE_NAME}}/nilai_ppm", nilaiPPM);
      Firebase.RTDB.setString(&fbdo, "{{DEVICE_NAME}}/status", statusUdara);
    }
  }
}
`;

export default function AdminDashboard() {
  const [devices, setDevices] = useState<Device[]>(() => {
    const saved = localStorage.getItem('cs_all_devices');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'CS-DAPUR-01', user: 'Budi Santoso', userEmail: 'budi@example.com', status: 'Online', ppm: 450, lastActive: 'Baru saja' },
      { id: 'CS-KAMAR-02', user: 'Siti Aminah', userEmail: 'siti@example.com', status: 'Online', ppm: 800, lastActive: '2 mnt lalu' },
      { id: 'CS-RUANG-03', user: 'Keluarga Rahman', userEmail: 'rahman@example.com', status: 'Offline', ppm: '--', lastActive: '5 jam lalu' },
      { id: 'CS-DAPUR-04', user: 'Warung Makan Berkah', userEmail: 'warung@example.com', status: 'Warning', ppm: 1250, lastActive: 'Baru saja' },
    ];
  });

  useEffect(() => {
    localStorage.setItem('cs_all_devices', JSON.stringify(devices));
  }, [devices]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showSourceModal, setShowSourceModal] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [showBindModal, setShowBindModal] = useState(false);
  
  const [newDeviceId, setNewDeviceId] = useState('');
  const [newDeviceStatus, setNewDeviceStatus] = useState('Online');
  const [bindUserEmail, setBindUserEmail] = useState('');
  const [bindSuccess, setBindSuccess] = useState(false);
  
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync with pending purchases
  useEffect(() => {
    const purchaseStatus = localStorage.getItem('cs_purchase_status');
    const userEmail = localStorage.getItem('cs_user_email');
    if (purchaseStatus === 'pending' && userEmail) {
      // Find if we already auto-added this email to devices
      const existing = devices.find(d => d.userEmail === userEmail || d.user === userEmail);
      if (!existing) {
         const users = JSON.parse(localStorage.getItem('cs_registered_users') || '[]');
         const userObj = users.find((u: any) => u.email === userEmail);
         const userName = userObj ? userObj.username : userEmail;

         setDevices(prev => [
            { id: 'CS-PEMBELI-' + Math.floor(Math.random()*1000), user: userName, userEmail: userEmail, status: 'Menunggu Bind', ppm: '--', lastActive: 'Belum Aktif' },
            ...prev
         ]);
      }
    }
  }, []);

  const handleAddDevice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeviceId.trim()) return;

    const newDev: Device = {
      id: newDeviceId,
      user: 'Belum Terdaftar', // Will be filled when user registers
      status: newDeviceStatus,
      ppm: '--',
      lastActive: 'Belum Aktif'
    };

    setDevices([newDev, ...devices]);
    setShowAddModal(false);
    setSelectedDevice(newDev);
    setShowQRModal(true); // Show QR right after create
    
    // Reset form
    setNewDeviceId('');
    setNewDeviceStatus('Online');
  };

  const handleBindUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDevice || !bindUserEmail.trim()) return;

    // Simulate Server-side binding
    setDevices(prev => prev.map(d => {
       if (d.id === selectedDevice.id) {
          // Attempt to find the user's name from cs_registered_users
          const users = JSON.parse(localStorage.getItem('cs_registered_users') || '[]');
          const userObj = users.find((u: any) => u.email === bindUserEmail);
          const userName = userObj ? userObj.username : bindUserEmail;

          return { ...d, user: userName, userEmail: bindUserEmail, status: 'Online' };
       }
       return d;
    }));

    // Local override for simulation in the same browser
    const currentUserEmail = localStorage.getItem('cs_user_email');
    if (currentUserEmail === bindUserEmail) {
       localStorage.setItem('cs_purchase_status', 'bound'); // remove pending state
    }

    setBindSuccess(true);
    setTimeout(() => {
      setBindSuccess(false);
      setShowBindModal(false);
      setBindUserEmail('');
    }, 2000);
  };

  const handleCopySourceCode = () => {
    if (!selectedDevice) return;
    const sourceCode = TEMPLATE_SOURCE_CODE.replace(/\{\{DEVICE_NAME\}\}/g, selectedDevice.id);
    navigator.clipboard.writeText(sourceCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans p-6 md:p-12 relative">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-zinc-400">Manajemen Perangkat CarbonSense</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black rounded-lg text-sm font-bold transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Tambah Device
            </button>
            <Link to="/" className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm hover:bg-zinc-800 transition-colors flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Keluar
            </Link>
          </div>
        </header>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-2xl">
            <Cpu className="w-6 h-6 text-emerald-400 mb-4" />
            <p className="text-3xl font-bold">{devices.length + 120}</p>
            <p className="text-sm text-zinc-400">Total Device Aktif</p>
          </div>
          <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-2xl">
            <Users className="w-6 h-6 text-blue-400 mb-4" />
            <p className="text-3xl font-bold">{devices.filter(d => d.user && !d.user.includes('Belum')).length + 85}</p>
            <p className="text-sm text-zinc-400">Pengguna Terdaftar</p>
          </div>
          <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-2xl">
            <Activity className="w-6 h-6 text-red-400 mb-4" />
            <p className="text-3xl font-bold text-red-400">{devices.filter(d => d.status === 'Warning').length + 2}</p>
            <p className="text-sm text-red-400/80">Device Status Bahaya</p>
          </div>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800 rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
            <h2 className="text-lg font-bold">Daftar Perangkat Terdaftar</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-900/80 text-zinc-400">
                <tr>
                  <th className="px-6 py-4 font-medium">Device ID</th>
                  <th className="px-6 py-4 font-medium">Pengguna</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">PPM Terakhir</th>
                  <th className="px-6 py-4 font-medium">Aktivitas Terakhir</th>
                  <th className="px-6 py-4 font-medium text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {devices.map((dev, i) => (
                  <tr key={i} className="hover:bg-zinc-800/20 transition-colors">
                    <td className="px-6 py-4 font-mono text-emerald-400">{dev.id}</td>
                    <td className="px-6 py-4">{dev.user}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        dev.status === 'Online' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        dev.status === 'Warning' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                        dev.status === 'Menunggu Bind' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                        'bg-zinc-800 text-zinc-400 border border-zinc-700'
                      }`}>
                        {dev.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold">{dev.ppm}</td>
                    <td className="px-6 py-4 text-zinc-400">{dev.lastActive}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {(dev.user === 'Belum Terdaftar' || dev.status === 'Menunggu Bind') && (
                          <>
                            <button 
                              onClick={() => { 
                                setSelectedDevice(dev); 
                                setBindUserEmail(dev.userEmail || '');
                                setShowBindModal(true); 
                              }}
                              className="p-2 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 border border-amber-500/20 rounded-lg transition-colors"
                              title="Tautkan Pengguna"
                            >
                              <UserPlus className="w-4 h-4" />
                            </button>
                            {dev.user === 'Belum Terdaftar' && (
                              <button 
                                onClick={() => { setSelectedDevice(dev); setShowQRModal(true); }}
                                className="p-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 border border-blue-500/20 rounded-lg transition-colors"
                                title="Tampilkan QR Code"
                              >
                                <QrCode className="w-4 h-4" />
                              </button>
                            )}
                          </>
                        )}
                        <button 
                          onClick={() => { setSelectedDevice(dev); setShowSourceModal(true); }}
                          className="p-2 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/20 rounded-lg transition-colors"
                          title="Lihat Source Code"
                        >
                          <Code className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Bind User Modal */}
      {showBindModal && selectedDevice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
              <h3 className="text-xl font-bold">Tautkan Akun ke Device</h3>
              <button disabled={bindSuccess} onClick={() => setShowBindModal(false)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              {bindSuccess ? (
                <div className="text-center py-6">
                   <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                   <h4 className="text-xl font-bold mb-2">Berhasil Ditautkan!</h4>
                   <p className="text-zinc-400">Device {selectedDevice.id} sekarang milik {bindUserEmail}.</p>
                </div>
              ) : (
                <form onSubmit={handleBindUser} className="space-y-4">
                  <p className="text-sm text-zinc-400 mb-4">
                    Masukkan email pengguna untuk menautkan perangkat <strong className="text-emerald-400">{selectedDevice.id}</strong>.
                  </p>
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Email Pengguna Pembeli</label>
                    <input 
                      type="email" 
                      required 
                      value={bindUserEmail}
                      onChange={(e) => setBindUserEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl focus:outline-none focus:border-emerald-500/50 transition-colors placeholder:text-zinc-700" 
                      placeholder="Misal: satriautama@example.com" 
                    />
                  </div>
                  <button type="submit" className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl transition-colors mt-6 flex justify-center items-center gap-2">
                    <UserPlus className="w-5 h-5" /> Konfirmasi Binding
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Device Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
              <h3 className="text-xl font-bold">Daftarkan Device Baru</h3>
              <button onClick={() => setShowAddModal(false)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <form onSubmit={handleAddDevice} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Nama Device (ID)</label>
                  <input 
                    type="text" 
                    required 
                    value={newDeviceId}
                    onChange={(e) => setNewDeviceId(e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl focus:outline-none focus:border-emerald-500/50 transition-colors placeholder:text-zinc-700" 
                    placeholder="Misal: CS-RUANGTAMU-02" 
                  />
                  <p className="text-xs text-zinc-500 mt-2">Gunakan format kapital tanpa spasi untuk menghindari error pada Firebase path.</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Status Awal</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Online', 'Offline', 'Warning'].map(status => (
                      <label key={status} className={`p-3 border rounded-xl text-center cursor-pointer transition-colors ${
                        newDeviceStatus === status 
                          ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400 font-bold' 
                          : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700'
                      }`}>
                        <input 
                          type="radio" 
                          name="status" 
                          value={status} 
                          className="sr-only"
                          checked={newDeviceStatus === status}
                          onChange={(e) => setNewDeviceStatus(e.target.value)}
                        />
                        {status}
                      </label>
                    ))}
                  </div>
                </div>
                <button type="submit" className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl transition-colors mt-6">
                  Buat Device & Generate QR
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {showQRModal && selectedDevice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-sm overflow-hidden text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 pb-0 flex justify-end">
              <button onClick={() => setShowQRModal(false)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-8 pt-2">
              <h3 className="text-xl font-bold mb-2">Device Berhasil Dibuat</h3>
              <p className="text-sm text-zinc-400 mb-8">
                Minta pengguna untuk melakukan scan QR Code di bawah ini untuk mendaftar dan menautkan device <strong className="text-emerald-400">{selectedDevice.id}</strong>.
              </p>
              
              <div className="bg-white p-6 rounded-2xl inline-block mb-8">
                <QRCodeSVG 
                  value={`${window.location.origin}/register?device=${selectedDevice.id}`}
                  size={200}
                  level="H"
                  includeMargin={false}
                />
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    setShowQRModal(false);
                    setShowSourceModal(true);
                  }}
                  className="flex-1 py-3 bg-zinc-800 hover:bg-zinc-700 font-medium rounded-xl transition-colors"
                >
                  Lihat Source Code
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Source Code Modal */}
      {showSourceModal && selectedDevice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/80 backdrop-blur">
              <div>
                <h3 className="text-xl font-bold">Source Code Firmware \`.ino\`</h3>
                <p className="text-sm text-zinc-400 mt-1">Generated khusus untuk device: <strong className="text-emerald-400">{selectedDevice.id}</strong></p>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={handleCopySourceCode} 
                  className={`px-4 py-2 ${copied ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700 border-transparent'} border rounded-lg flex items-center gap-2 text-sm font-medium transition-colors`}
                >
                  {copied ? <><CheckCircle2 className="w-4 h-4" /> Tersalin!</> : <><Copy className="w-4 h-4" /> Copy Code</>}
                </button>
                <button onClick={() => setShowSourceModal(false)} className="p-2 border border-zinc-800 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-6 bg-zinc-950 font-mono text-sm">
              <pre className="text-emerald-300/80">
                <code>
                  {TEMPLATE_SOURCE_CODE.replace(/\{\{DEVICE_NAME\}\}/g, selectedDevice.id).split('\n').map((line, i) => (
                    <div key={i} className="hover:bg-zinc-900/50 px-2 py-0.5 rounded flex">
                      <span className="w-8 text-zinc-600 select-none border-r border-zinc-800/50 mr-4 text-right pr-2">{i + 1}</span>
                      <span className={line.includes('API_KEY') || line.includes('DATABASE_URL') || line.includes('emisi_pabrik') || line.includes(selectedDevice.id) ? 'text-blue-300' : ''}>
                        {line}
                      </span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
