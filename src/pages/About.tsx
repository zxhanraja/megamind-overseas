import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Target, Eye, Award, Users, History } from 'lucide-react';
import CTA from '../components/sections/CTA';
import BackToHome from '../components/common/BackToHome';

export default function About() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      <BackToHome />
      {/* Page Header */}
      <section className="purple-gradient py-24 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-display font-bold mb-6"
          >
            About Megamind Overseas
          </motion.h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Empowering the next generation of global leaders through world-class education guidance and support.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-8">Our Story & Commitment</h2>
              <div className="prose prose-lg text-slate-600">
                <p className="mb-6">
                  Founded with a vision to bridge the gap between ambitious students and global academic opportunities, Megamind Overseas has grown into one of India's most trusted overseas education consultancies. Our journey began with a simple observation: many talented students were held back not by lack of ability, but by lack of information and guidance.
                </p>
                <p className="mb-6">
                  Today, we stand as a comprehensive support system for students, offering everything from initial counseling to post-departure assistance. We believe that every student deserves a chance to study in an environment that challenges and inspires them, regardless of geographical boundaries.
                </p>
                <p>
                  Our team consists of seasoned professionals who have themselves navigated the international education landscape. This firsthand experience, combined with our extensive network of partner universities, allows us to provide insights that are both practical and profound.
                </p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 gap-8">
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 shadow-xl">
                <div className="w-12 h-12 purple-gradient rounded-xl flex items-center justify-center mb-6 text-white">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
                <p className="text-slate-600">
                  To provide transparent, ethical, and high-quality guidance to students, ensuring they find the right academic path that aligns with their career aspirations and personal growth.
                </p>
              </div>
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 shadow-xl">
                <div className="w-12 h-12 purple-gradient rounded-xl flex items-center justify-center mb-6 text-white">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
                <p className="text-slate-600">
                  To be the global leader in international education consultancy, recognized for our commitment to student success and our role in shaping a more connected and educated world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-slate-900">Our Core Values</h2>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">The principles that guide every interaction and decision at Megamind Overseas.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Integrity', desc: 'We maintain the highest standards of honesty and transparency in all our dealings.', icon: CheckCircle2 },
              { title: 'Excellence', desc: 'We strive for perfection in our services, ensuring every student gets the best possible outcome.', icon: Award },
              { title: 'Student-First', desc: 'The success and well-being of our students are at the heart of everything we do.', icon: Users },
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-3xl shadow-lg border border-slate-100 text-center"
              >
                <div className="w-16 h-16 bg-primary-light/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary-light">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed SEO Content */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-lg max-w-none text-slate-700">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-8">Why Megamind Overseas is Different</h2>
            <p>
              Choosing an education consultant is one of the most important decisions you'll make in your study abroad journey. At Megamind Overseas, we don't just process applications; we build futures. Our approach is holistic, considering not just your academic background, but also your personality, long-term goals, and financial considerations.
            </p>
            <p>
              We understand that the process of moving to a new country can be overwhelming. From choosing between Malta and the UK to understanding the nuances of the Canadian PR system, there's a lot to consider. Our consultants are trained to simplify this complexity, providing you with clear, actionable advice at every stage.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Our Global Network</h3>
            <p>
              Over the years, we have built strong relationships with hundreds of universities and colleges across the globe. These partnerships allow us to provide our students with exclusive insights into campus life, scholarship opportunities, and even direct access to admission officers. Whether you're looking for a top-tier research university or a specialized vocational college, our network ensures you have the best options available.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Commitment to Ethical Counseling</h3>
            <p>
              In an industry where misinformation can be common, we pride ourselves on our ethical standards. We never make false promises about visas or jobs. Instead, we provide realistic assessments and work tirelessly to maximize your chances of success through legitimate channels. Our 98% visa success rate is a testament to this meticulous and honest approach.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Supporting You Beyond Admissions</h3>
            <p>
              Our relationship with our students doesn't end when they receive their visa. We provide comprehensive pre-departure briefings that cover everything from cultural etiquette to opening a bank account in your new country. We also have a strong alumni network that helps new students settle in and find their footing in a foreign land.
            </p>

            <div className="bg-primary-light/5 p-8 rounded-3xl border border-primary-light/10 my-12">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions About Us</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-slate-900">How long has Megamind Overseas been in operation?</h4>
                  <p className="text-slate-600">We have been serving students for over a decade, with thousands of successful placements in top universities worldwide.</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Is your counseling free?</h4>
                  <p className="text-slate-600">Yes, our initial counseling and profile evaluation sessions are completely free of charge to help you understand your options without any commitment.</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Where are your offices located?</h4>
                  <p className="text-slate-600">Our main headquarters is in New Delhi, but we serve students from all over India through our digital counseling platforms.</p>
                </div>
              </div>
            </div>

            <p className="text-slate-500 text-sm italic">
              Keywords: About Megamind Overseas, Education consultants in India, Study abroad mission, Global education vision, Ethical counseling, Student success stories.
            </p>
          </div>
        </div>
      </section>

      <CTA />
    </motion.main>
  );
}
