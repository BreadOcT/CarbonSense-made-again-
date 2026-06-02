import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function BackButton() {
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === '/') return null;

  return (
    <AnimatePresence>
      <motion.button 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        onClick={() => {
          if (location.pathname === '/dashboard') {
            navigate('/select-device');
          } else {
            navigate(-1);
          }
        }} 
        className="fixed bottom-6 lg:bottom-10 left-6 lg:left-10 z-[100] p-4 bg-zinc-900/90 backdrop-blur-md border border-zinc-700/50 rounded-full text-zinc-300 hover:text-white hover:bg-zinc-800 transition-all shadow-xl flex items-center justify-center group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
      </motion.button>
    </AnimatePresence>
  );
}
