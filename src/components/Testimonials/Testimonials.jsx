import { useState } from "react";

const Testimonials = () => {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 xl:px-8 w-full">

        <div className="bg-gray-100 rounded-3xl px-8 py-10 md:px-12 md:py-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

            {/* Left — quote */}
            <div className="flex flex-col gap-6 lg:flex-1">

              {/* Logo — constrained height */}
              <div className="h-10 flex items-center">
                <img
                  src="https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,h_144,e_colorize,co_rgb:15172F/v1755003650/storyblok/logos/interno-sniffers.svg"
                  alt="Intero - The Sniffers"
                  className="h-8 w-auto object-contain"
                  loading="lazy"
                />
              </div>

              <blockquote className="text-2xl md:text-3xl font-bold text-[#0f1623] leading-snug">
                "Proxify can really find very skilled professionals in a very short time – people who really fit in the team. I think any enterprise will benefit from that."
              </blockquote>

              <div className="block sm:hidden lg:block">
                <p className="font-medium text-[#0f1623]">Kris Huybs</p>
                <p className="text-gray-500 text-sm">ICT Director</p>
              </div>
            </div>

            {/* Right — photo + play button */}
            <div className="flex flex-col items-center gap-4 lg:flex-shrink-0">
              <div
                className="relative w-56 h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 cursor-pointer"
                onClick={() => setShowVideo(true)}
              >
                {/* Circle image */}
                <div className="w-full h-full rounded-full overflow-hidden">
                  <img
                    src="https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_632,h_632/v1/storyblok/client-reviews/kris-huybs.jpg"
                    alt="Kris Huybs"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>

                {/* Play button — outside the overflow:hidden circle */}
                <button
                  aria-label="play video"
                  className="absolute bottom-3 right-3 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform z-10"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M8 5.14v14l11-7-11-7z" fill="#0f1623" />
                  </svg>
                </button>
              </div>

              <div className="hidden sm:block lg:hidden text-center">
                <p className="font-medium text-[#0f1623]">Kris Huybs</p>
                <p className="text-gray-500 text-sm">ICT Director</p>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Video Popup */}
      {showVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
          onClick={() => setShowVideo(false)}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowVideo(false)}
              className="absolute -top-10 right-0 text-white text-3xl font-light hover:text-gray-300 transition-colors"
              aria-label="close video"
            >
              ✕
            </button>
            <div className="relative w-full rounded-2xl overflow-hidden" style={{ paddingBottom: "56.25%" }}>
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-2xl"
                src="https://player.vimeo.com/video/1094982597?color=7BA893&title=0&byline=0&portrait=0&autoplay=1&autopause=0&loop=1"
                allow="autoplay; fullscreen; picture-in-picture"
                loading="lazy"
                title="Kris Huybs - Proxify testimonial"
              />
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default Testimonials;