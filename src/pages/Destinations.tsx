import React from 'react';
import { motion } from 'motion/react';
import Destinations from '../components/sections/Destinations';
import CTA from '../components/sections/CTA';
import BackToHome from '../components/common/BackToHome';

export default function DestinationsPage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      <BackToHome />
      {/* Header */}
      <section className="purple-gradient py-24 text-center text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Study Destinations</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Explore world-class education opportunities in top countries across the globe. Find your perfect academic home.
          </p>
        </div>
      </section>

      <Destinations />

      {/* SEO Content */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-lg max-w-none text-slate-700">
            <h2 className="text-4xl font-display font-bold text-slate-900 mb-8">Choosing the Right Destination for Your Global Education</h2>
            <p>
              Selecting the right country to study in is perhaps the most critical decision in your overseas education journey. It's not just about the university; it's about the culture, the lifestyle, the cost of living, and the long-term career opportunities. At Megamind Overseas, we help you weigh these factors to find the destination that best fits your profile and aspirations.
            </p>
            <p>
              Each of our featured destinations—Malta, UK, Canada, Australia, and Europe—offers a unique set of advantages. Whether you're looking for the academic prestige of the UK, the immigration-friendly policies of Canada, or the affordable European experience in Malta, we provide the expert insights you need to make an informed choice.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Malta: The Mediterranean's Academic Hub</h3>
            <p>
              Malta is a rising star in the world of international education. As an English-speaking country in the heart of the Mediterranean, it offers a high standard of education at a fraction of the cost of other European destinations. Its membership in the Schengen area provides students with unparalleled travel opportunities across Europe.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">The United Kingdom: A Legacy of Excellence</h3>
            <p>
              The UK remains a top choice for students seeking academic rigor and global recognition. With its new Graduate Route allowing for a 2-year post-study work visa, the UK is more attractive than ever. From the historic colleges of London to the innovative universities in the north, the UK offers a diverse range of academic environments.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Canada: Innovation and Diversity</h3>
            <p>
              Canada is celebrated for its welcoming culture and high quality of life. It is a leader in technology and innovation, offering students excellent research facilities and strong industry connections. The clear pathways to permanent residency make it a favorite for students looking to build a long-term future abroad.
            </p>

            <div className="bg-slate-50 p-10 rounded-[2rem] border border-slate-100 my-12 shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Destination FAQs</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-slate-900">Which country is best for PR?</h4>
                  <p className="text-slate-600">Canada and Australia are generally considered the most immigration-friendly, with clear point-based systems for international graduates to apply for permanent residency.</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Which destination is the most affordable?</h4>
                  <p className="text-slate-600">Malta and certain European countries like Germany or Poland offer some of the most affordable tuition fees and living costs for international students.</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Can I study in Europe without learning the local language?</h4>
                  <p className="text-slate-600">Yes, many universities in Europe offer a wide range of programs taught entirely in English, especially at the postgraduate level.</p>
                </div>
              </div>
            </div>

            <p className="text-slate-500 text-sm italic">
              Keywords: Study abroad destinations, Best countries to study abroad, Study in Malta vs UK, Canada student opportunities, European education guide.
            </p>
          </div>
        </div>
      </section>

      <CTA />
    </motion.main>
  );
}
