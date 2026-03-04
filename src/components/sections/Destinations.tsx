import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const destinations = [
  {
    name: 'Malta',
    code: 'mt',
    image: 'https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?auto=format&fit=crop&q=80&w=800',
    description: 'The gem of the Mediterranean. Affordable education and gateway to Europe.',
    features: ['Schengen Country', 'English Speaking', 'Post-study Work'],
    path: '/destinations/malta'
  },
  {
    name: 'UK',
    code: 'gb',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=800',
    description: 'World-class universities and rich cultural heritage. Home to Oxford and Cambridge.',
    features: ['2-Year PSW', 'Top Rankings', 'Fast Process'],
    path: '/destinations/uk'
  },
  {
    name: 'Canada',
    code: 'ca',
    image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&q=80&w=800',
    description: 'The land of opportunities. High quality of life and excellent PR prospects.',
    features: ['PR Pathway', 'High Quality', 'Work Rights'],
    path: '/destinations/canada'
  },
  {
    name: 'Australia',
    code: 'au',
    image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80&w=800',
    description: 'Stunning landscapes and innovative education systems. Perfect for research.',
    features: ['Great Climate', 'High Salaries', 'Post-study Work'],
    path: '/destinations/australia'
  },
  {
    name: 'Europe',
    code: 'eu',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800',
    description: 'Diverse cultures and low-cost education in countries like Germany and France.',
    features: ['Low Tuition', 'Rich History', 'Schengen Access'],
    path: '/destinations/europe'
  },
  {
    name: 'USA',
    code: 'us',
    image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&q=80&w=800',
    description: 'The land of dreams. Home to Ivy League universities and global tech giants.',
    features: ['STEM Extensions', 'Top Universities', 'OPT/CPT Rights'],
    path: '/destinations/usa'
  }
];

export default function Destinations() {
  return (
    <section className="py-32 bg-[#FDFDFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary-light font-bold tracking-[0.3em] uppercase text-[10px] mb-6 block"
            >
              Global Opportunities
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-display font-bold text-slate-900 leading-tight tracking-tight"
            >
              Popular Study <span className="text-primary-light italic">Destinations</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 md:mt-0"
          >
            <Link to="/destinations" className="text-primary-deep font-bold flex items-center hover:text-primary-light transition-all group text-sm uppercase tracking-widest">
              Explore All
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {destinations.map((dest, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-[2.5rem] overflow-hidden bg-white border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="h-72 overflow-hidden relative">
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center space-x-3 shadow-sm">
                  <img 
                    src={`https://flagcdn.com/w40/${dest.code}.png`} 
                    alt={`${dest.name} flag`}
                    className="w-5 h-auto rounded-sm shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-widest">{dest.name}</span>
                </div>
              </div>
              
              <div className="p-10">
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-4 tracking-tight">Study in {dest.name}</h3>
                <p className="text-slate-500 mb-8 line-clamp-2 font-light leading-relaxed">
                  {dest.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-10">
                  {dest.features.map((feat, j) => (
                    <span key={j} className="text-[10px] font-bold uppercase tracking-widest bg-slate-50 text-slate-400 px-3 py-1 rounded-full group-hover:bg-primary-light/10 group-hover:text-primary-light transition-colors">
                      {feat}
                    </span>
                  ))}
                </div>
                
                <Link 
                  to={dest.path}
                  className="w-full inline-flex items-center justify-center bg-slate-50 text-slate-900 py-4 rounded-2xl font-bold text-sm hover:bg-primary-deep hover:text-white transition-all duration-300 group"
                >
                  Explore Details
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
