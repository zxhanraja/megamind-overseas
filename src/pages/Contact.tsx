import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageCircle, Send, Clock, Globe } from 'lucide-react';
import BackToHome from '../components/common/BackToHome';

export default function Contact() {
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
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Have questions? We're here to help you start your global education journey. Reach out to our expert team today.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 className="text-3xl font-display font-bold text-slate-900 mb-8">Get in Touch</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-light/10 rounded-xl flex items-center justify-center text-primary-light shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Our Office</h4>
                      <p className="text-slate-600">123 Global Education Tower, Connaught Place, New Delhi, India 110001</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-light/10 rounded-xl flex items-center justify-center text-primary-light shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Phone Number</h4>
                      <p className="text-slate-600">+91 98765 43210</p>
                      <p className="text-slate-600">+91 11 2345 6789</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-light/10 rounded-xl flex items-center justify-center text-primary-light shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Email Address</h4>
                      <p className="text-slate-600">info@megamindoverseas.com</p>
                      <p className="text-slate-600">admissions@megamindoverseas.com</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-light/10 rounded-xl flex items-center justify-center text-primary-light shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Working Hours</h4>
                      <p className="text-slate-600">Mon - Sat: 10:00 AM - 6:30 PM</p>
                      <p className="text-slate-600">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-slate-900 text-white shadow-2xl">
                <h3 className="text-2xl font-bold mb-4">Quick Support</h3>
                <p className="text-white/70 mb-6">Need immediate assistance? Chat with our experts on WhatsApp.</p>
                <a
                  href="https://wa.me/919876543210"
                  className="inline-flex items-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-600 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp Now</span>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 shadow-xl">
                <h3 className="text-3xl font-display font-bold text-slate-900 mb-8">Send Us a Message</h3>
                <form className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
                    <input type="tel" placeholder="+91 98765 43210" className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Interested Destination</label>
                    <select className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light transition-all appearance-none">
                      <option>Select Country</option>
                      <option>Malta</option>
                      <option>UK</option>
                      <option>Canada</option>
                      <option>Australia</option>
                      <option>Europe</option>
                    </select>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Your Message</label>
                    <textarea rows={5} placeholder="Tell us about your study plans..." className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light transition-all resize-none"></textarea>
                  </div>
                  <div className="md:col-span-2 pt-4">
                    <button className="w-full purple-gradient text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-primary-light/30 transition-all flex items-center justify-center space-x-2">
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] bg-slate-200 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Globe className="w-16 h-16 text-primary-deep mx-auto mb-4 opacity-20" />
            <p className="text-slate-500 font-medium">Interactive Map Integration Coming Soon</p>
          </div>
        </div>
        {/* Placeholder for Google Maps */}
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.921312368986!2d77.216721!3d28.632429!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd37b741d0fd%3A0x69d1730d9d9e0d21!2sConnaught%20Place%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1625065000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          className="grayscale opacity-80"
        ></iframe>
      </section>

      {/* SEO Content */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-lg max-w-none text-slate-700">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-8">Connect with New Delhi's Leading Overseas Education Experts</h2>
            <p>
              At Megamind Overseas, we understand that every student's journey is unique. Whether you're just starting to explore the idea of studying abroad or you're ready to submit your visa application for Malta, UK, or Canada, our team is here to provide the expert guidance you need. Our office in the heart of New Delhi is a hub of information and support for aspiring international students.
            </p>
            <p>
              We believe in the power of personal connection. While our digital platforms allow us to serve students across India, we always welcome you to visit our office for a face-to-face consultation. Our counselors are not just experts in admissions and visas; they are mentors who are genuinely invested in your success.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Why Reach Out to Us?</h3>
            <p>
              The study abroad process is filled with deadlines, documentation requirements, and complex regulations. A single mistake can lead to delays or even visa rejections. By contacting Megamind Overseas, you gain access to a wealth of knowledge and experience that minimizes these risks. We stay updated with the latest changes in immigration policies for countries like Australia and the UK, ensuring that the advice you receive is always accurate and timely.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Personalized Consultation Process</h3>
            <p>
              When you reach out to us, we don't just give you a brochure. We start by listening. We want to know about your academic background, your career goals, your budget, and your personal preferences. This information allows us to create a customized roadmap for your global education. Our consultation process is designed to be transparent and empowering, giving you the confidence to make informed decisions about your future.
            </p>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 my-12">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Contact FAQs</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-slate-900">Do I need an appointment to visit your office?</h4>
                  <p className="text-slate-600">While walk-ins are welcome, we recommend booking an appointment in advance to ensure that the most relevant counselor is available to speak with you.</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Can I get a consultation over the phone?</h4>
                  <p className="text-slate-600">Yes, we offer comprehensive telephonic and video consultations for students who are unable to visit our New Delhi office.</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">What documents should I bring for the first meeting?</h4>
                  <p className="text-slate-600">For a more productive session, please bring copies of your academic transcripts (10th, 12th, and Graduation), your CV, and any English proficiency test scores (if available).</p>
                </div>
              </div>
            </div>

            <p className="text-slate-500 text-sm italic">
              Keywords: Contact Megamind Overseas, Study abroad consultants New Delhi, Overseas education help, Student visa assistance contact, Global education experts.
            </p>
          </div>
        </div>
      </section>
    </motion.main>
  );
}
