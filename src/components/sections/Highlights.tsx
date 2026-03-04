import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileText, Zap, Briefcase, GraduationCap, Globe2 } from 'lucide-react';
import { cn } from '../lib/utils';

const highlights = [
  {
    title: 'No IELTS Required',
    description: 'Many of our partner universities offer English proficiency waivers based on your medium of instruction.',
    icon: ShieldCheck
  },
  {
    title: 'Gateway to Schengen',
    description: 'Study in Malta or other European countries and get access to 27+ Schengen nations.',
    icon: Globe2
  },
  {
    title: 'Low Documentation',
    description: 'We simplify the complex paperwork, making your application process smooth and hassle-free.',
    icon: FileText
  },
  {
    title: 'Work Opportunities',
    description: 'Earn while you learn with part-time work rights and post-study work permits in top countries.',
    icon: Briefcase
  },
  {
    title: 'Fast Processing',
    description: 'Our direct tie-ups with universities ensure quick offer letters and rapid visa processing.',
    icon: Zap
  }
];

export default function Highlights() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary-light font-bold tracking-[0.3em] uppercase text-xs mb-4 block"
          >
            The Megamind Advantage
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold text-slate-900"
          >
            Why Choose Us
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="flex flex-col items-start">
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mb-6 text-slate-400 group-hover:bg-primary-light group-hover:text-white transition-all duration-500">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
          
          {/* Special CTA Card - More Subtle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="p-10 rounded-3xl bg-slate-900 text-white flex flex-col justify-center items-start shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-light/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <GraduationCap className="w-12 h-12 mb-6 text-primary-light" />
            <h3 className="text-2xl font-display font-bold mb-4">Ready to Start?</h3>
            <p className="mb-8 text-white/50 font-light">Get a free profile evaluation from our expert counselors today.</p>
            <Link to="/contact" className="bg-primary-light text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-primary-deep transition-all">
              Book Now
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
