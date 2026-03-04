import React from 'react';
import Hero from '../components/sections/Hero';
import Highlights from '../components/sections/Highlights';
import Destinations from '../components/sections/Destinations';
import Services from '../components/sections/Services';
import Testimonials from '../components/sections/Testimonials';
import CTA from '../components/sections/CTA';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />
      <Highlights />
      <Destinations />
      <Services />
      <Testimonials />

      {/* Professional About Section */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-primary-light font-bold tracking-[0.3em] uppercase text-[10px] mb-6 block">Our Legacy</span>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-8 leading-[1.1] tracking-tight">
                Your Trusted Partner for <span className="text-primary-light">Global Education.</span>
              </h2>
              <p className="text-lg text-slate-500 mb-10 leading-relaxed font-light">
                Megamind Overseas is a premier education consultancy dedicated to helping students navigate the complexities of studying abroad. With years of experience and a track record of success, we provide transparent, expert, and personalized guidance.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  'Personalized Selection',
                  'Visa Assistance (98%)',
                  'Scholarship Guidance',
                  'Post-arrival Support'
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3 text-slate-700">
                    <div className="w-5 h-5 rounded-full bg-primary-light/10 flex items-center justify-center text-primary-light">
                      <CheckCircle2 className="w-3 h-3" />
                    </div>
                    <span className="text-sm font-bold tracking-tight">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-slate-50">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200"
                  alt="Students collaborating"
                  className="w-full aspect-[4/3] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative Element */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary-light/10 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      <CTA />
    </motion.main>
  );
}
