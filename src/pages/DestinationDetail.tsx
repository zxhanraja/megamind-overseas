import React from 'react';
import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, MapPin, GraduationCap, Briefcase, Globe, ArrowRight } from 'lucide-react';
import CTA from '../components/sections/CTA';
import BackToHome from '../components/common/BackToHome';

const countryData: Record<string, any> = {
  malta: {
    name: 'Malta',
    code: 'mt',
    title: 'Study in Malta: Your Gateway to European Excellence',
    heroImage: 'https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?auto=format&fit=crop&q=80&w=2000',
    description: 'Experience world-class education in the heart of the Mediterranean. Malta offers a unique blend of history, culture, and modern academic standards.',
    highlights: ['Schengen Area Access', 'Affordable Tuition Fees', 'English-Speaking Environment', 'Post-Study Work Rights'],
    content: `
      Malta is rapidly becoming one of the most popular study destinations for international students, especially those from India. Known for its stunning landscapes and rich history, this Mediterranean archipelago offers much more than just a beautiful backdrop for your studies. It provides a high standard of education that is recognized globally.

      ### Why Choose Malta?
      One of the biggest advantages of studying in Malta is that it is a member of the European Union and the Schengen Area. This means that as a student in Malta, you have the opportunity to travel across 27+ European countries without the need for additional visas. Furthermore, Malta is an English-speaking country, making it an easy transition for international students.

      ### Academic Excellence
      Malta's education system is modeled after the British system, ensuring high academic standards. Whether you're interested in Business, IT, Tourism, or Healthcare, Maltese institutions offer a wide range of programs at undergraduate and postgraduate levels. The University of Malta, one of the oldest in the world, is a hub of research and innovation.

      ### Cost of Living and Tuition
      Compared to other European destinations, Malta is remarkably affordable. Tuition fees are competitive, and the cost of living—including accommodation, food, and transport—is lower than in major cities like London or Paris. This makes it an ideal choice for students looking for quality education on a budget.

      ### Career Opportunities
      The Maltese government is very supportive of international students. You are allowed to work part-time during your studies, which helps cover living expenses and provides valuable work experience. After graduation, there are various pathways to stay and work in Malta, especially in growing sectors like iGaming, Finance, and Technology.
    `
  },
  uk: {
    name: 'United Kingdom',
    code: 'gb',
    title: 'Study in the UK: A Tradition of Academic Brilliance',
    heroImage: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=2000',
    description: 'Join a legacy of excellence. The UK offers world-renowned universities, cutting-edge research, and a vibrant multicultural environment.',
    highlights: ['2-Year Post-Study Work Visa', 'Global Recognition', 'Fast-Track Degrees', 'Rich Cultural Heritage'],
    content: `
      The United Kingdom has long been a global leader in education, home to some of the world's most prestigious universities like Oxford, Cambridge, and Imperial College London. Studying in the UK offers you a chance to be part of a rich academic tradition while gaining skills that are highly valued by employers worldwide.

      ### World-Class Institutions
      UK universities consistently rank among the best in the world. They are known for their rigorous academic standards, innovative teaching methods, and strong emphasis on research. Whether you're pursuing a degree in Law, Medicine, Engineering, or the Arts, a UK qualification is a mark of quality.

      ### The Graduate Route (PSW)
      One of the most exciting developments for international students is the Graduate Route, which allows students who have completed an undergraduate or master's degree to stay and work in the UK for two years (three years for PhD students). This provides an excellent opportunity to gain international work experience and kickstart your career.

      ### Short and Intensive Courses
      Unlike many other countries, undergraduate degrees in the UK are typically three years long, and master's degrees are often just one year. This intensive approach allows you to graduate sooner and save on tuition and living costs without compromising on the quality of your education.

      ### Multicultural Experience
      The UK is a melting pot of cultures. As a student, you'll meet people from all over the world, fostering a global perspective that is essential in today's interconnected economy. From the bustling streets of London to the historic charm of Edinburgh, every city offers a unique and enriching experience.
    `
  },
  canada: {
    name: 'Canada',
    code: 'ca',
    title: 'Study in Canada: Innovation, Diversity, and Opportunity',
    heroImage: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&q=80&w=2000',
    description: 'Discover why Canada is the top choice for international students. High-quality education, welcoming communities, and clear pathways to PR.',
    highlights: ['Post-Graduation Work Permit', 'Pathway to Permanent Residency', 'High Quality of Life', 'Safe & Welcoming Environment'],
    content: `
      Canada is consistently ranked as one of the best countries in the world to live and study. For international students, it offers a unique combination of high-quality education, affordable living, and a welcoming, multicultural society.

      ### Academic Excellence and Innovation
      Canadian universities and colleges are known for their high academic standards and rigorous quality controls. Whether you're studying at a large research university or a small community college, you'll receive an education that is recognized and respected globally. Canada is a leader in fields like Technology, Healthcare, and Environmental Science.

      ### Post-Graduation Work Permit (PGWP)
      The PGWP is a major draw for international students. It allows you to stay and work in Canada for up to three years after graduation, depending on the length of your program. This work experience is invaluable and can be a stepping stone to permanent residency through programs like Express Entry.

      ### Quality of Life
      Canada is known for its safety, natural beauty, and high standard of living. Major cities like Toronto, Vancouver, and Montreal are consistently ranked among the most livable cities in the world. As a student, you'll have access to excellent healthcare, public transport, and a wide range of recreational activities.

      ### A Welcoming Society
      Canada is a truly multicultural nation that celebrates diversity. International students are welcomed with open arms, and there are numerous support systems in place to help you adjust to your new life. Whether it's through campus clubs or community organizations, you'll find it easy to make friends and feel at home.
    `
  },
  australia: {
    name: 'Australia',
    code: 'au',
    title: 'Study in Australia: Innovation and Adventure',
    heroImage: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80&w=2000',
    description: 'Experience a world-class education system in one of the most beautiful countries on Earth. Australia offers incredible research opportunities and a vibrant lifestyle.',
    highlights: ['Post-Study Work Rights', 'High Minimum Wage', 'Global Recognition', 'Stunning Landscapes'],
    content: `
      Australia is a leading global destination for international students, known for its high-quality education, friendly people, and exceptional quality of life.

      ### World-Class Education
      Australian universities are consistently ranked among the top 100 in the world. The Australian education system is highly regulated, ensuring that international students receive a high-quality education regardless of where they choose to study.

      ### Work While You Study
      One of the biggest draws for students in Australia is the ability to work part-time. Most student visas allow you to work up to 48 hours per fortnight during the semester and full-time during breaks. This is a great way to gain local work experience and help with living costs.

      ### Post-Study Work Rights
      The Temporary Graduate visa (subclass 485) allows international students to stay and work in Australia after they graduate. This is an excellent pathway for those looking to gain professional experience in a global market.
    `
  },
  europe: {
    name: 'Europe',
    code: 'eu',
    title: 'Study in Europe: Culture, History, and Innovation',
    heroImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=2000',
    description: 'Explore diverse cultures and world-renowned education systems across Europe. From Germany to France, Europe offers unique opportunities for every student.',
    highlights: ['Schengen Mobility', 'Low Tuition Fees', 'Rich Cultural Heritage', 'High Academic Standards'],
    content: `
      Europe is home to some of the oldest and most prestigious universities in the world. Studying in Europe offers a unique blend of academic excellence and cultural immersion.

      ### Diverse Opportunities
      Whether you want to study Engineering in Germany, Fashion in France, or Business in Spain, Europe has a program for you. Many countries offer English-taught programs, making it accessible for international students.

      ### Affordable Education
      Many European countries offer low-cost or even tuition-free education at public universities, even for international students. This makes Europe an attractive option for those looking for high-quality education without the high price tag.

      ### Schengen Mobility
      As a student in a Schengen country, you have the freedom to travel across most of Europe without additional visas. This is a fantastic opportunity to explore different cultures and build a global network.
    `
  },
  usa: {
    name: 'USA',
    code: 'us',
    title: 'Study in the USA: The Land of Innovation',
    heroImage: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&q=80&w=2000',
    description: 'Pursue your dreams in the most popular study destination in the world. The USA offers unparalleled research facilities and a diverse range of programs.',
    highlights: ['STEM OPT Extension', 'Ivy League Excellence', 'Global Networking', 'Diverse Campus Life'],
    content: `
      The United States is home to more international students than any other country in the world. It offers a vast range of institutions, from small liberal arts colleges to large research universities.

      ### Academic Excellence
      The USA is home to many of the world's top-ranked universities. American institutions are known for their flexible curriculum, cutting-edge technology, and emphasis on practical learning and research.

      ### STEM OPT Extension
      International students in STEM fields (Science, Technology, Engineering, and Mathematics) can apply for a 24-month extension to their Optional Practical Training (OPT), allowing them to work in the USA for up to three years after graduation.

      ### Networking and Career Prospects
      Studying in the USA provides access to a global network of professionals and industry leaders. Many universities have strong ties with Silicon Valley and other major tech and business hubs, providing excellent internship and job opportunities.
    `
  }
};

export default function DestinationDetail() {
  const { country } = useParams();
  const data = country ? countryData[country.toLowerCase()] : null;

  if (!data) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="text-4xl font-bold">Destination Not Found</h1>
        <Link to="/destinations" className="text-primary-light mt-4 inline-block">Back to Destinations</Link>
      </div>
    );
  }

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      <BackToHome />
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={data.heroImage}
            alt={data.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-slate-900/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-white">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <div className="flex items-center space-x-4 mb-6">
              <img
                src={`https://flagcdn.com/w80/${data.code}.png`}
                alt={`${data.name} flag`}
                className="w-12 h-auto rounded-md shadow-2xl border border-white/20"
                referrerPolicy="no-referrer"
              />
              <span className="text-sm font-bold uppercase tracking-[0.3em] text-white/80">Study in {data.name}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 drop-shadow-2xl">{data.title}</h1>
            <p className="text-xl text-white/90 max-w-3xl leading-relaxed font-medium drop-shadow-lg">
              {data.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Highlights Bar */}
      <section className="bg-white py-12 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {data.highlights.map((highlight: string, i: number) => (
              <div key={i} className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-light/10 rounded-full flex items-center justify-center text-primary-light shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <span className="font-bold text-slate-900 text-sm md:text-base">{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <div className="prose prose-lg max-w-none text-slate-700">
                {data.content.split('\n\n').map((para: string, i: number) => {
                  if (para.startsWith('###')) {
                    return <h3 key={i} className="text-3xl font-display font-bold text-slate-900 mt-12 mb-6">{para.replace('### ', '')}</h3>;
                  }
                  return <p key={i} className="mb-6 leading-relaxed">{para.trim()}</p>;
                })}
              </div>

              {/* FAQ Section for Country */}
              <div className="mt-20 bg-slate-50 p-10 rounded-[2rem] border border-slate-100">
                <h3 className="text-3xl font-display font-bold text-slate-900 mb-8">Frequently Asked Questions</h3>
                <div className="space-y-6">
                  {[
                    { q: `What are the intake periods for ${data.name}?`, a: `Most universities in ${data.name} have two main intakes: September/October and January/February. Some institutions also offer a summer intake in May.` },
                    { q: `Can I work while studying in ${data.name}?`, a: `Yes, international students are generally allowed to work up to 20 hours per week during term time and full-time during vacations.` },
                    { q: `What is the average cost of living in ${data.name}?`, a: `The cost of living varies by city, but on average, you should budget between €800 to €1,200 per month for accommodation, food, and other expenses.` }
                  ].map((faq, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl shadow-sm">
                      <h4 className="font-bold text-slate-900 mb-2">{faq.q}</h4>
                      <p className="text-slate-600">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-8">
                {/* Quick Contact Form */}
                <div className="bg-white p-8 rounded-3xl shadow-2xl border border-slate-100">
                  <h3 className="text-2xl font-bold text-slate-900 mb-6">Inquire Now</h3>
                  <form className="space-y-4">
                    <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light" />
                    <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light" />
                    <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light" />
                    <select className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light">
                      <option>Select Destination</option>
                      <option>Malta</option>
                      <option>UK</option>
                      <option>Canada</option>
                    </select>
                    <button className="w-full purple-gradient text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-primary-light/30 transition-all">
                      Submit Inquiry
                    </button>
                  </form>
                </div>

                {/* Other Destinations */}
                <div className="bg-slate-900 p-8 rounded-3xl text-white">
                  <h3 className="text-2xl font-bold mb-6">Other Destinations</h3>
                  <div className="space-y-4">
                    {Object.keys(countryData).filter(k => k !== country?.toLowerCase()).map((key) => (
                      <Link
                        key={key}
                        to={`/destinations/${key}`}
                        className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
                      >
                        <span className="font-medium">{countryData[key].name}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </motion.main>
  );
}
