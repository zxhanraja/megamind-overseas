import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[4rem] bg-slate-900 p-12 md:p-24 text-center overflow-hidden shadow-2xl"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-light/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 max-w-4xl mx-auto">
            <span className="text-primary-light font-bold tracking-[0.4em] uppercase text-[10px] mb-8 block">Take the Leap</span>
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-10 leading-[1] tracking-tighter">
              Your Global Future <br />
              <span className="text-primary-light italic">Starts Here.</span>
            </h2>
            <p className="text-xl text-white/40 mb-14 leading-relaxed font-light max-w-2xl mx-auto">
              Join thousands of successful students who have achieved their global education goals with Megamind Overseas. Expert guidance is just a click away.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <Link 
                to="/contact" 
                className="w-full sm:w-auto bg-primary-light text-white px-12 py-5 rounded-full font-bold text-lg shadow-xl hover:bg-white hover:text-primary-deep transition-all transform hover:-translate-y-1 flex items-center justify-center group"
              >
                Apply Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-white/5 backdrop-blur-md border border-white/10 text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center group"
              >
                <MessageCircle className="mr-2 w-4 h-4 text-green-400" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Floating WhatsApp Button - Refined */}
      <motion.a 
        href="https://wa.me/919876543210" 
        target="_blank" 
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: [1, 1.1, 1], 
          opacity: 1,
          y: [0, -10, 0] 
        }}
        transition={{ 
          y: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          },
          scale: { 
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          },
          opacity: { duration: 0.5 }
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-6 md:right-10 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl flex items-center justify-center group"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 font-bold text-sm whitespace-nowrap">Chat with us</span>
        
        {/* Pulse effect */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20 -z-10" />
      </motion.a>
    </section>
  );
}
