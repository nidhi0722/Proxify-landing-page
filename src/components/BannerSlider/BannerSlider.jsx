import { useState, useRef } from "react";

const slides = [
  {
    id: 1,
    img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,h_640/v1754298096/storyblok/banner/apex-slide-2.webp",
    alt: "The end of the black box era in developer staffing",
  },
  {
    id: 2,
    img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,h_640/v1754298095/storyblok/banner/apex-slide-1.webp",
    alt: "The end of the black box era in developer staffing",
  },
];

const BannerSlider = () => {
  const [current, setCurrent] = useState(0);
  const carouselRef = useRef(null);

  const goTo = (index) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollTo({ left: el.clientWidth * index, behavior: "smooth" });
    setCurrent(index);
  };

  const prev = () => goTo((current - 1 + slides.length) % slides.length);
  const next = () => goTo((current + 1) % slides.length);

  return (
    <section
      className="py-8 md:py-20 lg:py-24 text-gray-900"
      style={{
        backgroundColor: "#C7C6FA",
        backgroundImage: "url(https://res.cloudinary.com/proxify-io/image/upload/f_auto,w_1920,h_860/v1754298096/storyblok/banner/apex-banner-section-bg.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 xl:px-8 flex h-full items-center justify-center">
        <div className="relative flex flex-col items-center justify-center gap-8 lg:flex-row lg:justify-between w-full">

          {/* Left — text */}
          <div className="max-w-[600px] text-center lg:text-left">
            <span className="mb-2 block text-sm font-medium uppercase tracking-widest">
              Full transparency on developer performance
            </span>
            <h2 className="mb-3 text-3xl md:text-4xl font-bold text-[#0f1623]">
              The end of the black box era in developer staffing
            </h2>
            <p className="text-gray-700 leading-relaxed">
              By combining exclusive research backed by Stanford University with proprietary
              insights from thousands of successful engagements, Proxify brings unmatched
              transparency to developer performance, an industry first in a space that has
              prioritized billable hours over accountability for too long.
            </p>
            <a
              href="https://proxify.io/articles/end-of-black-box-era-developer-performance"
              className="mt-8 inline-flex items-center px-6 py-3 rounded-full bg-[#0f1623] text-white text-sm font-semibold hover:bg-gray-800 transition-colors"
            >
              Learn More
            </a>
          </div>

          {/* Right — carousel */}
          <div className="relative flex flex-col items-end gap-4 shrink-0">
            {/* Slides */}
            <div
              ref={carouselRef}
              className="rounded-2xl overflow-hidden"
              style={{
                display: "flex",
                overflowX: "hidden",
                scrollSnapType: "x mandatory",
                width: "clamp(320px, 45vw, 500px)",
              }}
            >
              {slides.map((slide) => (
                <div
                  key={slide.id}
                  style={{ flexShrink: 0, width: "100%", scrollSnapAlign: "start" }}
                >
                  <img
                    src={slide.img}
                    alt={slide.alt}
                    className="w-full h-auto object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

            {/* Controls row: dots left, buttons right */}
            <div className="flex w-full items-center justify-between px-1">
              {/* Dot indicators */}
              <div className="flex items-center gap-2">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`rounded-full transition-all duration-300 ${
                      current === i
                        ? "w-4 h-2 bg-[#0f1623]"
                        : "w-2 h-2 bg-[#0f1623]/30 hover:bg-[#0f1623]/60"
                    }`}
                  />
                ))}
              </div>

              {/* Prev / Next */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  aria-label="previous slide"
                  className="w-9 h-9 rounded-full border border-[#0f1623]/30 flex items-center justify-center text-[#0f1623] hover:bg-[#0f1623]/10 transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <button
                  onClick={next}
                  aria-label="next slide"
                  className="w-9 h-9 rounded-full border border-[#0f1623]/30 flex items-center justify-center text-[#0f1623] hover:bg-[#0f1623]/10 transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BannerSlider;