import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import CTA from '../components/sections/CTA';
import BackToHome from '../components/common/BackToHome';

const faqs = [
  {
    category: 'General Questions',
    items: [
      { q: 'Why should I choose Megamind Overseas?', a: 'We offer personalized, ethical, and expert guidance with a 98% visa success rate and over a decade of experience in the industry.' },
      { q: 'Is there a fee for the initial consultation?', a: 'No, our initial profile evaluation and counseling sessions are completely free of charge.' },
      { q: 'Which countries do you specialize in?', a: 'We specialize in Malta, UK, Canada, Australia, and various European countries.' }
    ]
  },
  {
    category: 'Admissions & Requirements',
    items: [
      { q: 'Can I study abroad without IELTS?', a: 'Yes, many universities offer waivers based on your medium of instruction or internal English tests.' },
      { q: 'What are the minimum marks required to study abroad?', a: 'Requirements vary by university and course, but generally, a minimum of 55-60% in your previous studies is required.' },
      { q: 'When should I start the application process?', a: 'We recommend starting at least 6-8 months before the intake date to ensure enough time for admissions and visa processing.' }
    ]
  },
  {
    category: 'Visa & Financials',
    items: [
      { q: 'What is the visa success rate of Megamind Overseas?', a: 'We have a consistent 98% visa success rate across all our major destinations.' },
      { q: 'Do you help with education loans?', a: 'Yes, we provide guidance on the loan application process and help you with the required documentation.' },
      { q: 'Can I work while studying?', a: 'Most countries allow international students to work up to 20 hours per week during term time and full-time during vacations.' }
    ]
  }
];

export default function FAQ() {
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
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Find answers to common questions about studying abroad, admissions, and the visa process.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {faqs.map((group, i) => (
              <div key={i}>
                <h2 className="text-3xl font-display font-bold text-slate-900 mb-8 flex items-center">
                  <HelpCircle className="mr-3 w-8 h-8 text-primary-light" />
                  {group.category}
                </h2>
                <div className="space-y-4">
                  {group.items.map((item, j) => (
                    <motion.div
                      key={j}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: j * 0.1 }}
                      className="bg-slate-50 rounded-2xl p-6 border border-slate-100"
                    >
                      <h4 className="text-lg font-bold text-slate-900 mb-3">{item.q}</h4>
                      <p className="text-slate-600 leading-relaxed">{item.a}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-lg max-w-none text-slate-700">
            <h2 className="text-4xl font-display font-bold text-slate-900 mb-8">Everything You Need to Know About Studying Abroad</h2>
            <p>
              Navigating the world of international education can be daunting. There are so many questions, from choosing the right destination to understanding visa requirements and financial planning. At Megamind Overseas, we believe that clarity is the first step toward success. Our FAQ page is designed to provide you with quick, accurate, and helpful answers to the most common questions we receive from students and parents.
            </p>
            <p>
              Whether you're curious about the "No IELTS" options in Malta or the post-study work rights in the UK, we've got you covered. Our team of experts has compiled these answers based on years of experience and the latest updates from embassies and universities.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">The Importance of Accurate Information</h3>
            <p>
              In the study abroad process, misinformation can lead to costly mistakes. A misunderstood visa rule or a missed application deadline can delay your plans by a year or more. That's why we place a high priority on providing accurate and up-to-date information. If you don't find the answer you're looking for here, we encourage you to reach out to us directly for a personalized consultation.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Empowering Students Through Knowledge</h3>
            <p>
              We believe that an empowered student is one who can make informed decisions. By providing this wealth of information, we hope to demystify the study abroad process and make it more accessible to everyone. Our goal is to be your trusted partner, providing you with the knowledge and support you need to achieve your global education dreams.
            </p>

            <div className="bg-white p-10 rounded-[2rem] border border-slate-100 my-12 shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">More Questions?</h3>
              <p className="mb-8">Our counselors are always available to provide you with more detailed and personalized information. Don't hesitate to contact us.</p>
              <button className="purple-gradient text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-primary-light/30 transition-all">
                Book a Free Consultation
              </button>
            </div>

            <p className="text-slate-500 text-sm italic">
              Keywords: Study abroad FAQs, Overseas education questions, Student visa help, Malta education FAQ, UK study guide, Canada PR questions.
            </p>
          </div>
        </div>
      </section>

      <CTA />
    </motion.main>
  );
}
