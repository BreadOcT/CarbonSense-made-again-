import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BrainCircuit, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const steps = [
  {
    id: 'lokasi',
    title: 'Lokasi Penempatan',
    desc: 'Di ruangan manakah perangkat diletakkan?',
    options: ['Kamar Tidur', 'Ruang Keluarga', 'Dapur / Ruang Makan', 'Ruang Kerja', 'Lainnya']
  },
  {
    id: 'sirkulasi',
    title: 'Sirkulasi Udara',
    desc: 'Bagaimana kondisi ventilasi udara utama?',
    options: ['Tertutup ber-AC', 'Jendela rutin dibuka', 'Ada Exhaust Fan', 'Ruangan semi-terbuka']
  },
  {
    id: 'kapasitas',
    title: 'Kapasitas Hunian',
    desc: 'Jumlah orang rata-rata di ruangan ini?',
    options: ['1-2 Orang', '3-4 Orang', '5+ Orang', 'Jarang ditempati']
  },
  {
    id: 'polutan',
    title: 'Sumber Polutan',
    desc: 'Apa saja sumber asap/gas terdekat? (Pilih satu yang utama)',
    options: ['Kompor Gas', 'Aktivitas Merokok', 'Asap Kendaraan', 'Tidak Ada']
  },
  {
    id: 'rentan',
    title: 'Kelompok Rentan',
    desc: 'Ada penghuni dengan risiko kesehatan tinggi?',
    options: ['Bayi / Balita', 'Lansia / Penderita Asma', 'Tidak Ada']
  }
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<any[]>([]);
  const [isFinishing, setIsFinishing] = useState(false);

  const handleSelect = (option: string) => {
    if (!steps[currentStep]) return;
    const newAnswers = [...answers];
    newAnswers[currentStep] = { id: steps[currentStep].id, value: option };
    setAnswers(newAnswers);

    if (currentStep < steps.length - 1) {
      setTimeout(() => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1)), 300);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(prev => prev - 1);
  };

  const handleFinish = () => {
    setIsFinishing(true);
    localStorage.setItem('cs_onboarding_answers', JSON.stringify(answers));
    
    // Construct real profile from choices
    const profile = {
      lokasi: answers.find(a => a?.id === 'lokasi')?.value || '',
      sirkulasi: answers.find(a => a?.id === 'sirkulasi')?.value || '',
      kapasitas: answers.find(a => a?.id === 'kapasitas')?.value || '',
      polutan: [answers.find(a => a?.id === 'polutan')?.value].filter(Boolean) as string[],
      rentan: answers.find(a => a?.id === 'rentan')?.value || ''
    };
    localStorage.setItem('cs_ai_personality', JSON.stringify(profile));
    
    setTimeout(() => {
      navigate('/select-device');
    }, 1500);
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen bg-[#070707] text-white font-sans flex flex-col items-center justify-center p-6 overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[20%] w-[300px] h-[300px] bg-[#00C48C]/10 blur-[100px] rounded-full" />
      </div>

      <div className="w-full max-w-xl relative z-10">
        <header className="text-center mb-12">
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }}
            className="w-16 h-16 bg-[#00C48C]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-[#00C48C]/20"
          >
            <BrainCircuit className="w-8 h-8 text-[#00C48C]" />
          </motion.div>
          <h1 className="text-3xl font-black tracking-tighter mb-2">Simulasi AI Assistant</h1>
          <p className="text-zinc-500 text-sm">Bantu CarbonSense AI mengenali profil lingkungan Anda.</p>
        </header>

        <div className="mb-8">
           <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
             <motion.div 
               initial={{ width: 0 }}
               animate={{ width: `${progress}%` }}
               className="h-full bg-[#00C48C]"
             />
           </div>
           <div className="flex justify-between mt-3 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
             <span>Step {currentStep + 1} of {steps.length}</span>
             <span>{Math.round(progress)}% Complete</span>
           </div>
        </div>

        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {!isFinishing ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">{steps[currentStep]?.title}</h3>
                  <p className="text-zinc-400 mt-1">{steps[currentStep]?.desc}</p>
                </div>

                <div className="space-y-3">
                  {steps[currentStep]?.options?.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleSelect(opt)}
                      className={`w-full p-5 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between group ${
                        answers[currentStep]?.value === opt 
                          ? 'bg-[#00C48C]/10 border-[#00C48C] text-[#00C48C]' 
                          : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <span className="font-semibold">{opt}</span>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                         answers[currentStep]?.value === opt ? 'border-[#00C48C] bg-[#00C48C]' : 'border-zinc-800'
                      }`}>
                        {answers[currentStep]?.value === opt && <CheckCircle2 className="w-4 h-4 text-black" />}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-6">
                  {currentStep > 0 ? (
                    <button onClick={handleBack} className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm font-bold">
                      <ArrowLeft className="w-4 h-4" /> Kembali
                    </button>
                  ) : <div/>}

                  {currentStep === steps.length - 1 && answers[currentStep] && (
                    <button 
                      onClick={handleFinish}
                      className="px-8 py-3 bg-[#00C48C] text-black font-black rounded-xl hover:bg-[#00ab7a] transition-all flex items-center gap-2 shadow-lg shadow-[#00C48C]/10"
                    >
                      Selesai <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-20 h-20 bg-[#00C48C]/10 rounded-full flex items-center justify-center mb-6 animate-pulse">
                   <Activity className="w-10 h-10 text-[#00C48C]" />
                </div>
                <h3 className="text-2xl font-black tracking-tighter">Mempersiapkan Dashboard...</h3>
                <p className="text-zinc-500 mt-2">Menganalisis profil lingkungan dan menghubungkan AI assistant.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// Activity icon for the final screen
function Activity({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}
