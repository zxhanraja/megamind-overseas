import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Play, Users, Award, Globe2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 md:pt-48 pb-20 overflow-hidden bg-[#FDFDFF]">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-deep/5 -skew-x-12 translate-x-1/4 z-0" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-light/10 rounded-full blur-3xl z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-24 md:mb-32"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-slate-900 leading-[0.85] mb-8 tracking-tighter">
              Your Future <br />
              <span className="text-primary-light">Without Borders.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-500 mb-6 max-w-2xl mx-auto leading-relaxed font-light">
              Expert guidance for Malta, UK, Canada, Australia, and USA. We simplify the complex to make your global education dreams a reality.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link 
                to="/contact" 
                className="w-full sm:w-auto bg-primary-deep text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-primary-light transition-all transform hover:-translate-y-1 flex items-center justify-center group"
              >
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Stats with staggered animation */}
            <div className="grid grid-cols-3 gap-8 md:gap-16 pt-10 border-t border-slate-100">
              {[
                { label: 'Visa Success', value: '98%' },
                { label: 'Destinations', value: '15+' },
                { label: 'Students', value: '5k+' },
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.4 + (i * 0.1),
                    type: "spring",
                    stiffness: 100
                  }}
                  className="flex flex-col"
                >
                  <motion.span 
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                    className="text-2xl md:text-4xl font-bold text-slate-900"
                  >
                    {item.value}
                  </motion.span>
                  <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-400">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visuals - Moved further down */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative w-full max-w-6xl px-4"
          >
            {/* Main Image with Unique Mask */}
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white">
              <img 
                src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=1200" 
                alt="Successful students" 
                className="w-full aspect-video object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/40 to-transparent" />
            </div>

            {/* Floating Glass Card */}
            <motion.div 
              animate={{ 
                y: [0, -15, 0],
                rotate: [0, 2, 0]
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute -bottom-8 -right-2 md:-right-12 z-20 bg-white/95 backdrop-blur-2xl p-3 rounded-[1.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-white max-w-[140px] text-left"
            >
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-6 h-6 bg-primary-light/10 rounded-md flex items-center justify-center shrink-0">
                  <Award className="text-primary-light w-3 h-3" />
                </div>
                <div>
                  <div className="text-[8px] font-bold text-slate-900 leading-tight">Top Rated</div>
                  <div className="text-[6px] text-slate-400 font-bold uppercase tracking-wider">Agency 2024</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex -space-x-1">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-5 h-5 rounded-full border border-white overflow-hidden bg-slate-100">
                      <img src={`https://i.pravatar.cc/100?u=${i + 10}`} alt="User" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                  <div className="w-5 h-5 rounded-full border border-white bg-primary-light flex items-center justify-center text-[6px] font-bold text-white">
                    +5k
                  </div>
                </div>
                <div className="text-[7px] font-bold text-primary-deep bg-primary-light/10 px-1 py-0.5 rounded-md">
                  98%
                </div>
              </div>
            </motion.div>

            {/* Decorative Background Shape */}
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-primary-light/20 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
