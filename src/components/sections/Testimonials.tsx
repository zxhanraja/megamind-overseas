import React, { useState, useEffect } from 'react';
import { motion, useAnimationControls } from 'motion/react';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Rahul Sharma',
    date: '2 months ago',
    text: 'Megamind Overseas made my dream of studying in Europe a reality. Their guidance on the Malta visa process was exceptional. I highly recommend them!',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=rahul'
  },
  {
    name: 'Priya Patel',
    date: '1 month ago',
    text: 'I was confused about university choices in the UK, but the counselors here helped me find the perfect fit. The visa process was smooth and fast.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=priya'
  },
  {
    name: 'Ankit Verma',
    date: '3 weeks ago',
    text: 'The best consultancy for Canada! They helped me with everything from IELTS prep to pre-departure briefing. Truly professional service.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=ankit'
  },
  {
    name: 'Sneha Gupta',
    date: '4 days ago',
    text: 'Amazing experience with Megamind! They handled my Australia student visa with such ease. The team is very knowledgeable and supportive.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=sneha'
  },
  {
    name: 'Vikram Singh',
    date: '2 weeks ago',
    text: 'Got my US visa approved thanks to Megamind. Their mock interviews were a game changer. If you want to study abroad, this is the place.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=vikram'
  },
  {
    name: 'Meera Reddy',
    date: '1 week ago',
    text: 'The guidance I received for Germany was top-notch. From university applications to block accounts, they helped at every step.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=meera'
  },
  {
    name: 'Suresh Kumar',
    date: '3 months ago',
    text: 'Excellent service! They helped me secure a scholarship for my UK masters. Truly grateful for their professional approach.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=suresh'
  },
  {
    name: 'Ananya Das',
    date: '2 months ago',
    text: 'Highly professional and transparent. They made the entire process of applying to Australia very simple and stress-free.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=ananya'
  },
  {
    name: 'Karan Malhotra',
    date: '5 days ago',
    text: 'The team at Megamind is incredibly helpful. They guided me through every detail of my Canada student visa. 5 stars!',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=karan'
  },
  {
    name: 'Ishita Kapoor',
    date: '1 week ago',
    text: 'Best education consultants in Delhi. They have deep knowledge of European universities and the application process.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=ishita'
  },
  {
    name: 'Arjun Mehra',
    date: '2 weeks ago',
    text: 'Smooth process for UK visa. They assigned a dedicated counselor who was always available to answer my queries.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=arjun'
  },
  {
    name: 'Tanvi Jain',
    date: '3 days ago',
    text: 'Megamind Overseas is the place to go if you want to study in Malta. No IELTS issues were handled perfectly.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=tanvi'
  },
  {
    name: 'Rohan Joshi',
    date: '1 month ago',
    text: 'Very satisfied with their services for USA. The mock visa interviews were very realistic and helpful.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=rohan'
  },
  {
    name: 'Sonal Verma',
    date: '6 days ago',
    text: 'They made my Australia visa process so easy. Special thanks to the counseling team for their constant support.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=sonal'
  },
  {
    name: 'Abhishek Roy',
    date: '2 months ago',
    text: 'Great experience with Canada immigration. They provide honest advice and don\'t make false promises.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=abhishek'
  },
  {
    name: 'Nisha Pillai',
    date: '3 weeks ago',
    text: 'Professionalism at its best. They helped me get admission into a top UK university within weeks.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=nisha'
  },
  {
    name: 'Varun Nair',
    date: '10 days ago',
    text: 'If you are looking for European education, Megamind is the best. Their team is very experienced.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=varun'
  },
  {
    name: 'Aditi Sharma',
    date: '4 months ago',
    text: 'I got my scholarship for Malta because of their timely intervention and guidance. Thank you Megamind!',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=aditi'
  },
  {
    name: 'Prateek Jain',
    date: '2 months ago',
    text: 'Very helpful staff. They take care of everything from course selection to flight bookings.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=prateek'
  },
  {
    name: 'Ritika Singh',
    date: '1 week ago',
    text: 'Had an amazing experience for my UK visa. They are very details oriented and professional.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=ritika'
  }
];

const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.28 1.07-3.71 1.07-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const ReviewCard = ({ review }: { review: typeof reviews[0] }) => (
  <div className="flex-shrink-0 w-[280px] md:w-[400px] p-5 md:p-6 mx-2 md:mx-4 bg-white rounded-2xl md:rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-3 md:gap-4 transition-shadow hover:shadow-lg">
    <div className="flex justify-between items-start">
      <div className="flex items-center gap-2 md:gap-3">
        <img src={review.image} alt={review.name} className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
        <div>
          <h4 className="font-bold text-slate-900 leading-tight text-sm md:text-base">{review.name}</h4>
          <p className="text-[10px] md:text-xs text-slate-400 font-medium">{review.date}</p>
        </div>
      </div>
      <GoogleLogo />
    </div>
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`w-3 h-3 md:w-4 md:h-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'}`} />
      ))}
    </div>
    <p className="text-xs md:text-base text-slate-600 leading-relaxed line-clamp-3 md:line-clamp-4">
      "{review.text}"
    </p>
  </div>
);

export default function Testimonials() {
  const [isPaused, setIsPaused] = useState(false);

  // Triple the reviews for truly seamless loop
  const primaryRow = [...reviews, ...reviews, ...reviews];
  const secondaryRow = [...reviews.slice().reverse(), ...reviews.slice().reverse(), ...reviews.slice().reverse()];

  return (
    <section className="py-16 md:py-24 bg-[#FDFDFF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12 md:mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary-light font-bold tracking-[0.4em] uppercase text-[10px] mb-3 md:mb-4 block"
        >
          Google Reviews
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-2xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 leading-[1.2] md:leading-[1.1] tracking-tight"
        >
          Trusted by <span className="text-primary-light italic">Thousands</span> <br className="hidden md:block" />
          of Students Worldwide.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-3 md:gap-4 mt-6 md:mt-8"
        >
          <div className="flex items-center gap-1">
            <span className="text-xl md:text-2xl font-bold text-slate-900">4.9</span>
            <div className="flex -space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 md:w-5 md:h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
          </div>
          <div className="w-px h-6 md:h-8 bg-slate-200" />
          <div className="flex flex-col items-start leading-none">
            <span className="text-[10px] md:text-xs font-bold text-slate-900 uppercase tracking-wider">Top Rated</span>
            <span className="text-[8px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5 md:mt-1">Consultancy 2024</span>
          </div>
        </motion.div>
      </div>

      <div
        className="relative flex flex-col gap-6 md:gap-8 py-2 md:py-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Row 1 - Left to Right */}
        <div className="flex overflow-hidden relative">
          {/* Gradient Overlays - Hidden on mobile as per user request */}
          <div className="hidden md:block absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#FDFDFF] to-transparent z-10 pointer-events-none" />
          <div className="hidden md:block absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#FDFDFF] to-transparent z-10 pointer-events-none" />

          <motion.div
            className="flex will-change-transform"
            animate={{
              x: isPaused ? undefined : ["0%", "-33.33%"],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 60,
                ease: "linear",
              },
            }}
          >
            {primaryRow.map((review, i) => (
              <ReviewCard key={i} review={review} />
            ))}
          </motion.div>
        </div>

        {/* Row 2 - Right to Left */}
        <div className="hidden md:flex overflow-hidden relative">
          <motion.div
            className="flex will-change-transform"
            animate={{
              x: isPaused ? undefined : ["-33.33%", "0%"],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 70,
                ease: "linear",
              },
            }}
          >
            {secondaryRow.map((review, i) => (
              <ReviewCard key={i} review={review} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
