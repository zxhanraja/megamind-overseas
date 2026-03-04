import React from 'react';
import { motion } from 'motion/react';
import { FileCheck, ShieldCheck, AlertCircle, CheckCircle2, ArrowRight, Info, X } from 'lucide-react';
import CTA from '../components/sections/CTA';
import BackToHome from '../components/common/BackToHome';

export default function VisaAssistance() {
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
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Visa Assistance</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Our 98% visa success rate is a testament to our expertise. We guide you through every step of the complex visa process.
          </p>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-slate-900">Our Visa Success Process</h2>
            <p className="text-slate-600 mt-4">Meticulous planning and execution for a hassle-free visa experience.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Document Checklist', desc: 'We provide a comprehensive list of all required documents specific to your destination.' },
              { step: '02', title: 'File Preparation', desc: 'Our experts meticulously review and organize your documents to meet embassy standards.' },
              { step: '03', title: 'Mock Interviews', desc: 'We conduct rigorous practice sessions to build your confidence for the actual interview.' },
              { step: '04', title: 'Visa Submission', desc: 'We guide you through the final submission process and track your application status.' },
            ].map((item, i) => (
              <div key={i} className="relative p-8 rounded-3xl bg-slate-50 border border-slate-100 group hover:bg-white hover:shadow-xl transition-all">
                <div className="text-5xl font-display font-black text-primary-light/10 mb-6 group-hover:text-primary-light/20 transition-colors">{item.step}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Content */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-lg max-w-none text-slate-700">
            <h2 className="text-4xl font-display font-bold text-slate-900 mb-8">Navigating the Complexities of Student Visas</h2>
            <p>
              A student visa is the final and most crucial hurdle in your study abroad journey. Even with an admission letter from a top university, a visa rejection can bring your dreams to a standstill. At Megamind Overseas, we understand the high stakes involved. Our visa assistance service is designed to be thorough, transparent, and highly effective.
            </p>
            <p>
              Each country has its own set of rules, regulations, and documentation requirements. Whether it's the Tier 4 (General) student visa for the UK, the Study Permit for Canada, or the Student Visa for Malta, our team stays updated with the latest policy changes. We ensure that your application is not just complete, but also compelling.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Financial Documentation: The Key to Success</h3>
            <p>
              One of the most common reasons for visa rejection is insufficient or improperly documented financial proof. Embassies want to be sure that you have the funds to cover your tuition and living expenses without needing to work illegally. We help you organize your financial documents, including bank statements, loan letters, and sponsorship affidavits, ensuring they meet the specific requirements of the embassy.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">The Power of Mock Interviews</h3>
            <p>
              For many countries, the visa interview is a critical part of the process. It's your chance to demonstrate your genuine intent to study and your ties to your home country. Our counselors conduct multiple rounds of mock interviews, asking the tough questions that visa officers typically pose. We provide feedback on your answers, body language, and overall presentation, ensuring you are fully prepared.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Handling Previous Rejections</h3>
            <p>
              If you have had a visa rejection in the past, don't lose hope. We specialize in handling complex cases. We analyze the reasons for your previous rejection and help you build a stronger case for your next application. Our honest and strategic approach has helped many students overcome previous setbacks and successfully secure their visas.
            </p>

            <div className="grid md:grid-cols-2 gap-8 my-12">
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg">
                <div className="flex items-center space-x-3 mb-6">
                  <ShieldCheck className="w-8 h-8 text-green-500" />
                  <h3 className="text-2xl font-bold text-slate-900">Do's</h3>
                </div>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-1" />
                    <span>Provide honest and accurate information.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-1" />
                    <span>Keep all original documents ready.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-1" />
                    <span>Be clear about your career goals.</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg">
                <div className="flex items-center space-x-3 mb-6">
                  <AlertCircle className="w-8 h-8 text-red-500" />
                  <h3 className="text-2xl font-bold text-slate-900">Don'ts</h3>
                </div>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start space-x-2">
                    <X className="w-5 h-5 text-red-500 shrink-0 mt-1" />
                    <span>Never submit fake or altered documents.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <X className="w-5 h-5 text-red-500 shrink-0 mt-1" />
                    <span>Don't give vague or memorized answers.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <X className="w-5 h-5 text-red-500 shrink-0 mt-1" />
                    <span>Avoid showing intent to settle illegally.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-primary-light/5 p-10 rounded-[2rem] border border-primary-light/10 my-12">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Visa Assistance FAQs</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-slate-900">How long does the visa process take?</h4>
                  <p className="text-slate-600">Processing times vary by country and time of year. Generally, it can take anywhere from 3 weeks to 3 months. We recommend starting the process as early as possible.</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">What is the "Genuine Temporary Entrant" (GTE) requirement?</h4>
                  <p className="text-slate-600">This is a requirement for Australian student visas where you must prove that your primary intent is to study and that you plan to return home after your studies.</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Do I need to show my parents' income?</h4>
                  <p className="text-slate-600">Yes, if your parents are sponsoring your education, you will need to provide their income tax returns and proof of funds.</p>
                </div>
              </div>
            </div>

            <p className="text-slate-500 text-sm italic">
              Keywords: Student visa assistance, Visa success rate, Study permit Canada, UK student visa help, Malta visa for students, Visa interview preparation.
            </p>
          </div>
        </div>
      </section>

      <CTA />
    </motion.main>
  );
}
