import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

export default function BackToHome() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed top-24 left-4 md:left-10 z-40 hidden sm:block"
    >
      <Link 
        to="/" 
        className="flex items-center space-x-2 bg-white/50 backdrop-blur-sm border border-slate-200/50 px-3 py-1.5 rounded-full shadow-sm hover:bg-white hover:shadow-md transition-all group"
      >
        <ArrowLeft className="w-3.5 h-3.5 text-slate-400 group-hover:text-primary-light group-hover:-translate-x-1 transition-all" />
        <span className="font-bold text-[10px] uppercase tracking-widest text-slate-400 group-hover:text-primary-light">Home</span>
      </Link>
    </motion.div>
  );
}
