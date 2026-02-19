import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const Review = () => {
  const carouselRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Left column reviews (top to bottom)
  const leftReviews = [
    {
      id: 1,
      title: "Our Client Manager, Seah, is awesome",
      text: "We found quality talent for our needs. The developers are knowledgeable and offer good insights.",
      author: "Charlene Coleman",
      role: "Fractional VP, Marketing | Next2Me",
      avatar: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_150,h_150/v1/storyblok/client-reviews/charlene-coleman.jpg"
    },
    {
      id: 2,
      title: null,
      text: "The impact on the team has been great. We had very strong hires through Proxify. We onboarded professionals who really helped guide us towards a solid solution.",
      author: "Stef Traa",
      role: "Cofounder | Droppie",
      avatar: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_150,h_150/v1766144996/Patrick_In_der_Maur.jpg"
    },
    {
      id: 3,
      title: "100% positive experience",
      text: "Proxify is now my favorite consulting agency and I wish every agency operated like this!.",
      author: "Imran Brown",
      role: "Founder & CTO | Slatewell",
      avatar: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_150,h_150/v1/storyblok/client-reviews/imran-brown.jpg",
      featured: true
    }
  ];

  // Right column reviews (top to bottom)
  const rightReviews = [
    {
      id: 4,
      title: null,
      text: "I would absolutely recommend Proxify to other companies. As long as you want flexibility and someone who can be there for a long time, Proxify can help you find people who fit into the team very smoothly.",
      author: "Christian Elfving Hauan",
      role: "Deputy CEO and Interim CPTO | SweetSpot",
      avatar: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_150,h_150/v1766143554/Screenshot_2025-12-19_at_13.25.39.png"
    },
    {
      id: 5,
      title: null,
      text: "Working with the team at Proxify has been a great experience. They are knowledgeable on both the staffing end and our business.",
      author: "Patrick in de Maur",
      role: "Director and Product Manager | Dotlab",
      avatar: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_150,h_150/v1766147071/Stef_Traa.jpg"
    },
    {
      id: 6,
      title: "Exceeding expectations",
      text: "It's hard to put into words how well our contractor is working out. His contributions are so valuable and his communication exceeds my expectations.",
      author: "Laura Facciani",
      role: "Director of Product | Broadway Media",
      avatar: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_150,h_150/v1/storyblok/client-reviews/laura-facciani.jpg"
    },
    {
      id: 7,
      title: null,
      text: "Proxify can find very skilled professionals in a very short time. I think any enterprise can benefit from that.",
      author: "Kris Huybs",
      role: "ICT Director | Intero/The Sniffers",
      avatar: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_150,h_150/v1766143884/Screenshot_2025-12-19_at_13.28.09.png"
    }
  ];

  const experts = [
    {
      id: 1,
      name: "Isabella Helm",
      role: "Lead Game Designer at unidice",
      image: "https://res.cloudinary.com/proxify-io/image/upload/v1/storyblok/Isabella_Helm_2550b067ac.png",
      title: "unidice is on a quest to revolutionize gaming with Proxify",
      date: "Jun 05, 2023 · 6 min read",
      author: "Stefanija Tenekedjieva Haans",
      type: "Community"
    },
    {
      id: 2,
      name: "Sange Lee",
      role: "Executive Vice President of EF Education First",
      image: "https://res.cloudinary.com/proxify-io/image/upload/v1/storyblok/Sange_Lee_2_f6bd724e52.png",
      title: "Transforming education: How Proxify empowers EF Education First's digital growth",
      date: "Jun 23, 2023 · 7 min read",
      author: "Stefanija Tenekedjieva Haans",
      type: "Community"
    },
    {
      id: 3,
      name: "Johan Flodin",
      role: "Co-Founder (CPO) at Ayd",
      image: "https://res.cloudinary.com/proxify-io/image/upload/v1/storyblok/Johan_Flodin_ayd.png",
      title: "Ayd and Proxify: A powerful alliance for remote healthcare solutions",
      date: "Jul 07, 2023 · 4 min read",
      author: "Stefanija Tenekedjieva Haans",
      type: "Community"
    },
    {
      id: 4,
      name: "Tiina Korvenoja",
      role: "Head of Digital at Musti Group",
      image: "https://res.cloudinary.com/proxify-io/image/upload/v1/storyblok/Tiina_Korvenoja_musti.png",
      title: "Musti Group accelerates its transformation with Proxify Developers",
      date: "Oct 10, 2023 · 5 min read",
      author: "Stefanija Tenekedjieva Haans",
      type: "Community"
    }
  ];

  const handleScroll = () => {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
    const maxScroll = scrollWidth - clientWidth;
    setScrollProgress(maxScroll > 0 ? scrollLeft / maxScroll : 0);
  };

  const scrollCarousel = (direction) => {
    if (!carouselRef.current) return;
    const scrollAmount = 380;
    carouselRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  const TextReviewCard = ({ review, className = "" }) => (
    <div className={`bg-[#1a2139] rounded-2xl border border-gray-800 p-8 flex flex-col h-full hover:border-gray-700 transition-colors ${className}`}>
      {review.title && (
        <h3 className="font-bold text-white mb-4 text-lg">
          {review.title}
        </h3>
      )}
      <blockquote className="text-gray-300 mb-8 flex-1 leading-relaxed text-[15px]">
        {review.text}
      </blockquote>
      <div className="flex items-center gap-4 mt-auto">
        <img
          src={review.avatar}
          alt={review.author}
          width="48"
          height="48"
          loading="lazy"
          className="w-12 h-12 rounded-full object-cover flex-shrink-0"
        />
        <div>
          <p className="font-bold text-white text-sm">{review.author}</p>
          <p className="text-gray-400 text-xs mt-0.5">{review.role}</p>
        </div>
      </div>
    </div>
  );

  const TrustpilotCard = () => (
    <div className="bg-[#1a2139] rounded-2xl p-8 border border-gray-800 flex flex-col h-full">
      <div className="flex items-center mb-6">
        <span className="text-[#00b67a] text-2xl mr-2">★</span>
        <span className="text-white font-bold text-xl">Trustpilot</span>
      </div>
      <blockquote className="text-gray-300 text-[15px] leading-relaxed flex-1">
        The whole package of end-to-end recruitement. Proxify has it all.
      </blockquote>
      <div className="flex items-center gap-3 mt-6">
        <img
          src="https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_150,h_150/v1766143242/David_Adewunmi.jpg"
          className="w-12 h-12 rounded-full object-cover flex-shrink-0"
          alt="David Adewunmi"
          loading="lazy"
        />
        <div>
          <p className="text-white text-sm font-bold">David Adewunmi</p>
          <p className="text-gray-400 text-xs mt-0.5">Manager & Lead AI Business Architect | Crowe Foederer</p>
        </div>
      </div>
    </div>
  );

  const ExpertCard = ({ expert }) => (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col w-[280px] flex-shrink-0 snap-start cursor-pointer"
    >
      <div className="rounded-xl relative overflow-hidden h-[200px] mb-4">
        <img
          src={expert.image}
          alt={expert.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white font-bold text-2xl leading-tight">
            {expert.name.split(' ').map((n, i) => <div key={i}>{n}</div>)}
          </h3>
          <p className="text-white/60 text-[10px] mt-1 leading-snug">{expert.role}</p>
        </div>
      </div>

      <p className="text-gray-400 text-xs mb-1">{expert.date}</p>
      <p className="text-gray-400 text-xs mb-3">{expert.author}</p>
      <span className="text-xs font-medium text-white px-3 py-1 rounded-full border border-gray-700 bg-[#0f1623] w-fit mb-3">
        {expert.type}
      </span>
      <h3 className="text-white font-bold text-[15px] leading-snug">
        {expert.title}
      </h3>
    </motion.div>
  );

  return (
    <section className="bg-[#0f1623] min-h-screen relative font-sans">
      <div className="max-w-[1280px] mx-auto px-6 pt-24 pb-32">

        {/* Review Section: Left scrolls, Right sticky */}
        <div className="flex flex-col lg:flex-row gap-16 items-start mb-32">

          {/* LEFT SIDE - Scrolls normally (header + bottom 4 cards) */}
          <div className="lg:w-[50%] flex flex-col">
            {/* Header */}
            <div className="mb-12">
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-[1.1]">
                Trusted by the best
              </h2>
              <p className="text-gray-300 mb-8 text-lg leading-relaxed max-w-[320px]">
                Join the 2,500+ companies who trust us to grow their teams. We'll find the perfect developer to help your business thrive.
              </p>
              <a
                href="/hiring"
                className="inline-flex items-center justify-center bg-white text-[#0f1623] px-7 py-3.5 rounded-full font-bold hover:bg-gray-100 transition-all text-sm"
              >
                Find a developer
              </a>
            </div>

            {/* Bottom 4 cards - 2x2 grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <TextReviewCard review={leftReviews[2]} />
              <TextReviewCard review={rightReviews[2]} />
              <TrustpilotCard />
              <TextReviewCard review={rightReviews[3]} />
            </div>
          </div>

          {/* RIGHT SIDE - Sticky 4 cards in 2x2 grid */}
          <div className="lg:w-[50%] lg:sticky lg:top-24 self-start">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TextReviewCard review={leftReviews[0]} />
              <TextReviewCard review={rightReviews[0]} />
              <TextReviewCard review={leftReviews[1]} />
              <TextReviewCard review={rightReviews[1]} />
            </div>
          </div>

        </div>

        {/* Why top companies trust Proxify */}
        <div className="w-full">
          <h2 className="text-3xl font-bold text-white mb-2">Why top companies trust Proxify</h2>
          <p className="text-gray-400 mb-8">Insights from our developers and hiring experts.</p>

          <div
            ref={carouselRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto pb-6 snap-x scrollbar-hide"
          >
            {experts.map(expert => (
              <ExpertCard key={expert.id} expert={expert} />
            ))}
          </div>

          {/* Progress bar */}
          <div className="w-full h-[2px] bg-gray-800 mt-4 mb-6 rounded-full overflow-hidden">
            <div
              className="h-full bg-gray-400 rounded-full transition-all duration-200"
              style={{ width: `${Math.max(25, scrollProgress * 100)}%` }}
            />
          </div>

          {/* Bottom row: See our Blog + Nav arrows */}
          <div className="flex items-center justify-between">
            <a href="/blog" className="text-gray-400 hover:text-white transition-colors text-sm">
              See our Blog
            </a>
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollCarousel('left')}
                className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-white hover:bg-gray-800 transition-colors"
              >
                &lt;
              </button>
              <button
                onClick={() => scrollCarousel('right')}
                className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-white hover:bg-gray-800 transition-colors"
              >
                &gt;
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Review;