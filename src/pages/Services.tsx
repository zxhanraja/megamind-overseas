import React from 'react';
import { motion } from 'motion/react';
import {
  GraduationCap,
  FileCheck,
  Compass,
  HandCoins,
  PlaneTakeoff,
  BriefcaseBusiness,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import CTA from '../components/sections/CTA';
import BackToHome from '../components/common/BackToHome';

const services = [
  {
    title: 'Admission Guidance',
    description: 'Expert help in choosing the right course and university based on your profile and career goals.',
    icon: GraduationCap,
    details: 'Our counselors analyze your academic background, interests, and career aspirations to suggest the most suitable universities and programs. We assist with the entire application process, including SOP writing and document preparation.'
  },
  {
    title: 'Visa Assistance',
    description: 'Comprehensive support for student visa applications, documentation, and interview preparation.',
    icon: FileCheck,
    details: 'Navigating visa regulations can be tricky. We provide step-by-step guidance on visa documentation, financial requirements, and conduct mock interviews to build your confidence and ensure a high success rate.'
  },
  {
    title: 'Career Counseling',
    description: 'Personalized sessions to map out your future career path and global opportunities.',
    icon: Compass,
    details: 'We don\'t just help you get into a university; we help you build a career. Our experts provide insights into global job markets and help you choose courses that offer the best long-term prospects.'
  },
  {
    title: 'Scholarship Help',
    description: 'Guidance on identifying and applying for merit-based and need-based scholarships.',
    icon: HandCoins,
    details: 'Studying abroad is a significant investment. We help you identify various scholarship opportunities, grants, and bursaries offered by universities and external organizations to reduce your financial burden.'
  },
  {
    title: 'Pre-departure Support',
    description: 'Briefing on life abroad, accommodation assistance, and travel arrangements.',
    icon: PlaneTakeoff,
    details: 'Moving to a new country is a big step. We provide comprehensive briefings on cultural adaptation, local laws, banking, and healthcare. We also help with finding safe and affordable accommodation.'
  },
  {
    title: 'Post-arrival Assistance',
    description: 'Ongoing support to help you settle into your new environment and academic life.',
    icon: BriefcaseBusiness,
    details: 'Our support doesn\'t end when you land. We stay in touch to help you navigate any initial challenges, from university registration to finding part-time work opportunities.'
  }
];

export default function Services() {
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
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Our Services</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Comprehensive end-to-end support for your international education journey. We handle the details so you can focus on your future.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:shadow-2xl hover:bg-white transition-all group"
              >
                <div className="w-16 h-16 rounded-2xl purple-gradient flex items-center justify-center mb-8 text-white shadow-lg group-hover:scale-110 transition-transform">
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {service.details}
                </p>
                <div className="flex items-center text-primary-light font-bold">
                  <span>Learn More</span>
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-lg max-w-none text-slate-700">
            <h2 className="text-4xl font-display font-bold text-slate-900 mb-8">Why Professional Guidance Matters for Overseas Education</h2>
            <p>
              Applying to an international university is a complex process that involves much more than just filling out a form. It requires a strategic approach, a deep understanding of global education systems, and meticulous attention to detail. At Megamind Overseas, our services are designed to provide you with a competitive edge at every stage of this journey.
            </p>
            <p>
              Many students underestimate the importance of choosing the right course and university. This decision will shape your entire career. Our admission guidance service goes beyond just looking at rankings; we look at the curriculum, the faculty, the industry connections, and the post-study work opportunities to ensure that your choice is aligned with your long-term goals.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">The Importance of a Strong Application</h3>
            <p>
              Your application is your first introduction to the university. It needs to stand out. We help you craft compelling Statements of Purpose (SOPs) and Letters of Recommendation (LORs) that highlight your unique strengths and experiences. Our team of editors ensures that your application is professional, error-free, and persuasive.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Navigating the Financial Landscape</h3>
            <p>
              Financing your education is often the biggest hurdle. Our scholarship assistance service is dedicated to making global education more accessible. We help you navigate the myriad of scholarship options available, from university-specific awards to government-funded programs. We also provide guidance on education loans and financial planning to ensure that you are well-prepared for the costs involved.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Visa Success: Our Core Strength</h3>
            <p>
              A visa rejection can be devastating. That's why we place a huge emphasis on our visa assistance service. We stay updated with the latest changes in immigration policies for countries like Malta, UK, Canada, and Australia. Our meticulous document review process and rigorous mock interviews have resulted in a 98% visa success rate, giving our students the peace of mind they deserve.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Preparing for Life Abroad</h3>
            <p>
              Our support doesn't end with a visa stamp. We understand that moving to a foreign country can be a daunting experience. Our pre-departure and post-arrival services are designed to help you transition smoothly. From understanding cultural nuances to finding the best student accommodation, we provide practical advice that helps you feel at home from day one.
            </p>

            <div className="bg-white p-10 rounded-[2rem] border border-slate-100 my-12 shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Service FAQs</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-slate-900">How do you help with university selection?</h4>
                  <p className="text-slate-600">We use a data-driven approach, considering your grades, test scores, budget, and career goals to create a shortlisted selection of universities where you have the highest chance of admission and success.</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">What is included in your visa assistance?</h4>
                  <p className="text-slate-600">We provide a comprehensive checklist of required documents, review all your paperwork for accuracy, assist with the online application, and conduct multiple mock interviews to prepare you for the actual visa interview.</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Do you help with accommodation?</h4>
                  <p className="text-slate-600">Yes, we have partnerships with various student housing providers and can help you find safe, affordable, and convenient accommodation near your university.</p>
                </div>
              </div>
            </div>

            <p className="text-slate-500 text-sm italic">
              Keywords: Overseas education services, Admission guidance, Visa assistance New Delhi, Scholarship help for students, Pre-departure briefing, Study abroad support.
            </p>
          </div>
        </div>
      </section>

      <CTA />
    </motion.main>
  );
}
