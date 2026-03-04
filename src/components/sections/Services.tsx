import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  FileCheck, 
  Compass, 
  HandCoins, 
  PlaneTakeoff, 
  BriefcaseBusiness,
  ArrowRight
} from 'lucide-react';

const services = [
  {
    title: 'Admission Guidance',
    description: 'Expert help in choosing the right course and university based on your profile and career goals.',
    icon: GraduationCap
  },
  {
    title: 'Visa Assistance',
    description: 'Comprehensive support for student visa applications, documentation, and interview preparation.',
    icon: FileCheck
  },
  {
    title: 'Career Counseling',
    description: 'Personalized sessions to map out your future career path and global opportunities.',
    icon: Compass
  },
  {
    title: 'Scholarship Help',
    description: 'Guidance on identifying and applying for merit-based and need-based scholarships.',
    icon: HandCoins
  },
  {
    title: 'Pre-departure Support',
    description: 'Briefing on life abroad, accommodation assistance, and travel arrangements.',
    icon: PlaneTakeoff
  },
  {
    title: 'Job Search Support',
    description: 'Advice on part-time work rights and post-study career prospects in your destination.',
    icon: BriefcaseBusiness
  }
];

export default function Services() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-10 skew-x-12 transform translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary-light font-bold tracking-[0.3em] uppercase text-[10px] mb-6 block"
            >
              Our Expertise
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-display font-bold text-slate-900 leading-[1.1] mb-10 tracking-tight"
            >
              Comprehensive <br />
              <span className="text-primary-light italic">Solutions.</span>
            </motion.h2>
            <p className="text-slate-500 text-lg mb-12 leading-relaxed font-light max-w-md">
              From the moment you decide to study abroad until you land in your dream destination, Megamind Overseas is with you every step of the way.
            </p>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-8 lg:p-10 rounded-[2rem] lg:rounded-[2.5rem] bg-slate-900 text-white shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-light/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <h3 className="text-2xl font-display font-bold mb-4">Need Expert Advice?</h3>
              <p className="mb-8 text-white/50 font-light leading-relaxed">Our counselors are ready to help you navigate your global education journey.</p>
              <Link to="/contact" className="inline-flex items-center justify-center bg-primary-light text-white px-6 py-2.5 rounded-full font-bold text-xs hover:bg-white hover:text-primary-deep transition-all">
                Book Consultation
              </Link>
            </motion.div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2rem] bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-8 text-slate-400 group-hover:bg-primary-light group-hover:text-white transition-all duration-500">
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-900 mb-4 tracking-tight">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed font-light text-sm">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
