import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import CTA from '../components/sections/CTA';
import BackToHome from '../components/common/BackToHome';

const blogPosts = [
  {
    id: 1,
    title: 'Why Malta is the Best Kept Secret for International Students',
    excerpt: 'Discover the unique advantages of studying in Malta, from its English-speaking environment to its gateway to the Schengen area.',
    image: 'https://images.unsplash.com/photo-1527016021513-b09758b777bd?auto=format&fit=crop&q=80&w=800',
    date: 'Oct 15, 2024',
    author: 'Admin',
    category: 'Destinations'
  },
  {
    id: 2,
    title: 'Top 10 Scholarships for Indian Students in the UK',
    excerpt: 'A comprehensive guide to merit-based and need-based scholarships available for Indian students pursuing higher education in the UK.',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=800',
    date: 'Oct 10, 2024',
    author: 'Counselor',
    category: 'Scholarships'
  },
  {
    id: 3,
    title: 'How to Prepare for Your Canada Student Visa Interview',
    excerpt: 'Expert tips and common questions to help you ace your Canada study permit interview and ensure a successful outcome.',
    image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&q=80&w=800',
    date: 'Oct 05, 2024',
    author: 'Visa Expert',
    category: 'Visa Tips'
  }
];

export default function Blog() {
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
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Our Blog</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Insights, tips, and updates to help you navigate your international education journey.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {blogPosts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full flex items-center space-x-2 shadow-lg">
                    <Tag className="w-4 h-4 text-primary-light" />
                    <span className="text-xs font-bold text-slate-900">{post.category}</span>
                  </div>
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center space-x-4 text-sm text-slate-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                  </div>

                  <h2 className="text-2xl font-display font-bold text-slate-900 mb-4 group-hover:text-primary-light transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-slate-600 mb-8 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto">
                    <Link
                      to={`/blog/${post.id}`}
                      className="inline-flex items-center text-primary-deep font-bold hover:text-primary-light transition-colors group/link"
                    >
                      Read Full Article
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-lg max-w-none text-slate-700">
            <h2 className="text-4xl font-display font-bold text-slate-900 mb-8">Staying Informed: The Key to a Successful Study Abroad Journey</h2>
            <p>
              The world of international education is constantly evolving. From changes in visa policies to new scholarship opportunities and emerging study destinations, there's always something new to learn. At Megamind Overseas, our blog is dedicated to keeping you informed and empowered. We believe that an informed student is a confident student.
            </p>
            <p>
              Our blog articles are written by experts who have years of experience in the field of overseas education. We cover a wide range of topics, including destination guides, university spotlights, visa tips, and career advice. Whether you're just starting your research or you're preparing for your departure, you'll find valuable insights that will help you make the best decisions for your future.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Why You Should Follow Our Blog</h3>
            <p>
              Information is power. By staying updated with the latest trends and news, you can avoid common pitfalls and take advantage of new opportunities. For example, knowing about a new scholarship program in the UK or a change in the post-study work rights in Australia can significantly impact your plans. Our blog provides you with this information in a clear, concise, and actionable format.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Expert Tips for Every Stage</h3>
            <p>
              We understand that the study abroad process can be overwhelming. That's why we provide expert tips for every stage of the journey. From how to write a winning SOP to how to prepare for your visa interview, our articles are designed to provide you with practical advice that you can use immediately. We also share success stories from our alumni, providing you with inspiration and real-world examples of what's possible.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Engaging with Our Community</h3>
            <p>
              Our blog is more than just a source of information; it's a platform for engagement. We encourage our readers to share their thoughts, ask questions, and share their own experiences. By building a community of aspiring international students, we can all learn from each other and support each other in our global education goals.
            </p>

            <div className="bg-white p-10 rounded-[2rem] border border-slate-100 my-12 shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Blog FAQs</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-slate-900">How often do you update the blog?</h4>
                  <p className="text-slate-600">We aim to publish new articles at least once a week, covering the latest news and providing fresh insights into the world of overseas education.</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Can I request a topic for a blog post?</h4>
                  <p className="text-slate-600">Absolutely! We love hearing from our readers. If there's a specific topic you'd like us to cover, please reach out to us through our contact page.</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Are your blog articles free to read?</h4>
                  <p className="text-slate-600">Yes, all our blog content is completely free and accessible to everyone. Our goal is to provide value to the student community.</p>
                </div>
              </div>
            </div>

            <p className="text-slate-500 text-sm italic">
              Keywords: Overseas education blog, Study abroad tips, International student news, Visa guidance blog, Scholarship updates, Global education insights.
            </p>
          </div>
        </div>
      </section>

      <CTA />
    </motion.main>
  );
}
