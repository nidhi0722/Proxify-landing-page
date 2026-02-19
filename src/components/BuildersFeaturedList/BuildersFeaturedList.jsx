import { useRef, useState } from "react";

const episodes = [
  {
    id: 1,
    name: "Joris van de Donk",
    role: "Senior Solutions Architect",
    title: "Mastering Software Development: Creativity, Documentation & Joy in Coding with Joris van de Donk",
    date: "Mar 19, 2025",
    duration: "1 h",
    image: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_480,h_600/v1/storyblok/builders/people/joris-van-de-donk.png",
    logo: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,w_360,h_120/v1/storyblok/builders/logos/aws.svg",
    logoAlt: "AWS",
    youtube: "https://youtu.be/AD1G7yzeDyE?si=lbwqScVxZwUTpo_M",
    spotify: "https://open.spotify.com/episode/3wcaaXQ56LueJcMD00r55F",
  },
  {
    id: 2,
    name: "Lele Cao",
    role: "Senior Principal AI/ML Researcher",
    title: "AI in Gaming: Microsoft's Lele Cao on Generative AI, RAG, and Ethical Innovation at King",
    date: "May 13, 2025",
    duration: "56 min",
    image: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_480,h_600/v1/storyblok/builders/people/lele-cao.png",
    logo: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,w_438,h_120/v1/storyblok/builders/logos/activision-blizzard-king-king-at-microsoft.svg",
    logoAlt: "Activision Blizzard King",
    youtube: "https://youtu.be/6yZ4MVyfz5s?si=gNnYzxOAHbLGeAwm",
    spotify: "https://open.spotify.com/episode/3uxBCgQUI8Rpe8v5lsIMCi",
  },
  {
    id: 3,
    name: "Bryan DeNosky",
    role: "Senior Software Engineer",
    title: "The Hidden Challenges of Modern Software Development",
    date: "Oct 22, 2025",
    duration: "44 min",
    image: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_480,h_600/v1/storyblok/builders/people/bryan-denosky.png",
    logo: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,w_300,h_120/v1/storyblok/builders/logos/mojang-studios.svg",
    logoAlt: "Mojang Studios",
    youtube: "https://www.youtube.com/watch?v=dCmFFjFbDkA",
    spotify: "https://open.spotify.com/episode/0xaBaXVlcvC5LwRWluPe9R",
  },
  {
    id: 4,
    name: "Jesper Fredriksson",
    role: "Lead AI engineer",
    title: "Volvo's Jesper Fredriksson on Generative AI, UX, and the Future of Automotive Tech",
    date: "May 27, 2025",
    duration: "48 min",
    image: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_480,h_600/v1/storyblok/builders/people/jesper-fredriksson.png",
    logo: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,w_438,h_120/v1/storyblok/builders/logos/volvo.svg",
    logoAlt: "Volvo",
    youtube: "https://youtu.be/b83E28K5aFY?si=wFIpZgm_oQSAWchF",
    spotify: "https://open.spotify.com/episode/4esGZO45VWtVAkBk1onRzJ",
  },
  {
    id: 5,
    name: "Daron Yondem",
    role: "Application Innovation Tech Lead at Microsoft",
    title: "How Coaching Shapes Leadership: Insights from Microsoft's Daron Yöndem",
    date: "Jan 22, 2025",
    duration: "1 h 34 min",
    image: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_480,h_600/v1/storyblok/builders/people/daron-yondem.png",
    logo: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,w_438,h_120/v1/storyblok/builders/logos/microsoft.svg",
    logoAlt: "Microsoft",
    youtube: "https://youtu.be/68z3Q3HdUwc?si=MlDOBGsEY519MN20",
    spotify: "https://open.spotify.com/episode/6tigqPxsqL44gLsXHA5ul8",
  },
  {
    id: 6,
    name: "Gabor Harsanyi",
    role: "Head of Marketing and Corporate Relations Data Office",
    title: "Marketing and Data Leadership: Gabor Harsanyi on Data, AI, and Team Building at Ericsson",
    date: "Aug 27, 2025",
    duration: "52 min",
    image: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_480,h_600/v1/storyblok/builders/people/gabor-harsanyi.png",
    logo: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,w_300,h_120/v1/storyblok/builders/logos/ericsson.svg",
    logoAlt: "Ericsson",
    youtube: "https://www.youtube.com/watch?v=SlNT3kD-NLE",
    spotify: "https://open.spotify.com/episode/4g7UKUswT7dMKcOz068Kbm",
  },
  {
    id: 7,
    name: "Annie Lööf",
    role: "Swedish Minister of Enterprise",
    title: "Annie Lööf on Leadership, Innovation, and Supporting SMEs | The Builders Podcast",
    date: "Jan 7, 2025",
    duration: "1 h 21 min",
    image: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_480,h_600/v1/storyblok/builders/people/annie-loof.png",
    logo: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,w_330,h_120/v1/storyblok/builders/logos/government.svg",
    logoAlt: "Government",
    youtube: "https://youtu.be/hYr6tEuJJ-s?si=zE0HR2I8QQiye38I",
    spotify: "https://open.spotify.com/episode/79gBr40I40bEqXGmMSO5Od",
  },
];

const BuildersIcon = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
    <circle cx="15" cy="15" r="15" fill="white" fillOpacity="0.15" />
    <circle cx="11" cy="13" r="4" fill="white" />
    <circle cx="20" cy="17" r="3" fill="white" fillOpacity="0.7" />
  </svg>
);

const YoutubeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="4" fill="#FF0000" />
    <path d="M19.6 8.2C19.4 7.5 18.8 7 18.1 6.8C16.8 6.5 12 6.5 12 6.5C12 6.5 7.2 6.5 5.9 6.8C5.2 7 4.6 7.5 4.4 8.2C4.1 9.5 4.1 12 4.1 12C4.1 12 4.1 14.5 4.4 15.8C4.6 16.5 5.2 17 5.9 17.2C7.2 17.5 12 17.5 12 17.5C12 17.5 16.8 17.5 18.1 17.2C18.8 17 19.4 16.5 19.6 15.8C19.9 14.5 19.9 12 19.9 12C19.9 12 19.9 9.5 19.6 8.2Z" fill="white" />
    <path d="M10.5 14.5V9.5L15 12L10.5 14.5Z" fill="#FF0000" />
  </svg>
);

const SpotifyIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="12" fill="#1DB954" />
    <path d="M16.7 10.9C14.2 9.4 10.1 9.3 7.7 10C7.3 10.1 6.9 9.9 6.8 9.5C6.7 9.1 6.9 8.7 7.3 8.6C10.1 7.8 14.6 7.9 17.5 9.6C17.9 9.8 18 10.3 17.8 10.7C17.6 11 17.1 11.1 16.7 10.9ZM16.6 13.3C16.4 13.6 16 13.7 15.7 13.5C13.6 12.2 10.4 11.8 7.9 12.6C7.6 12.7 7.2 12.5 7.1 12.2C7 11.9 7.2 11.5 7.5 11.4C10.4 10.5 13.9 10.9 16.3 12.4C16.6 12.6 16.7 13 16.6 13.3ZM15.5 15.6C15.3 15.9 15 16 14.7 15.8C12.9 14.8 10.7 14.5 8 15.1C7.7 15.2 7.4 15 7.3 14.7C7.2 14.4 7.4 14.1 7.7 14C10.6 13.4 13.1 13.7 15.1 14.8C15.4 15 15.6 15.3 15.5 15.6Z" fill="white" />
  </svg>
);

const BuilderCard = ({ episode }) => (
  <div className="min-w-[280px] max-w-[280px] lg:min-w-[370px] lg:max-w-[370px] flex-shrink-0">
    <div className="relative rounded-xl overflow-hidden mb-4">
      <div className="absolute top-3 left-3 z-10"><BuildersIcon /></div>
      <img src={episode.image} alt={episode.name} className="w-full object-cover" style={{ aspectRatio: "4/5" }} loading="lazy" />
      <div className="absolute bottom-0 left-0 right-0 bg-[#0f1623] px-4 py-3 flex items-center justify-center" style={{ minHeight: "56px" }}>
        <img src={episode.logo} alt={episode.logoAlt} className="max-h-[32px] max-w-[120px] object-contain brightness-0 invert" loading="lazy" />
      </div>
    </div>
    <p className="text-gray-500 text-sm mb-2">Available on:</p>
    <div className="flex items-center gap-3 mb-4">
      <a href={episode.youtube} target="_blank" rel="noopener noreferrer">
        <YoutubeIcon />
      </a>
      <a href={episode.spotify} target="_blank" rel="noopener noreferrer">
        <SpotifyIcon />
      </a>
    </div>
    <div>
      <p className="font-semibold text-[#0f1623]">{episode.name}</p>
      <p className="text-gray-500 text-sm mb-3">{episode.role}</p>
      <p className="text-[#0f1623] text-lg font-semibold leading-snug mb-3">{episode.title}</p>
      <div className="flex items-center gap-2 text-sm">
        <span className="font-semibold text-[#0f1623]">{episode.date}</span>
        <span className="text-gray-400">·</span>
        <span className="text-gray-500">{episode.duration}</span>
      </div>
    </div>
  </div>
);

const BuildersFeaturedList = () => {
  const sliderRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const scroll = (dir) => {
    const slider = sliderRef.current;
    if (!slider) return;
    const cardWidth = slider.querySelector("div")?.offsetWidth || 370;
    slider.scrollBy({ left: dir * (cardWidth + 24), behavior: "smooth" });
  };

  const handleScroll = () => {
    const slider = sliderRef.current;
    if (!slider) return;
    const max = slider.scrollWidth - slider.clientWidth;
    setScrollProgress(max > 0 ? (slider.scrollLeft / max) * 100 : 0);
  };

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-gray-100">
      <div className="flex flex-col gap-6 md:gap-8 lg:gap-10">

        {/* Header — same container as other sections */}
        <div className="max-w-[1280px] mx-auto px-6 xl:px-8 w-full">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0f1623]">
            Featured episodes from our Builders podcast
          </h2>
        </div>

        {/* Slider — starts at same left edge as header, overflows right */}
        <div className="max-w-[1280px] mx-auto w-full overflow-hidden">
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto scroll-smooth px-6 xl:px-8"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {episodes.map((episode) => (
              <BuilderCard key={episode.id} episode={episode} />
            ))}
          </div>
        </div>

        {/* Progress bar + controls */}
        <div className="max-w-[1280px] mx-auto px-6 xl:px-8 w-full flex items-center gap-8">
          <div className="bg-gray-300 h-1 flex-grow overflow-hidden rounded-lg">
            <div
              className="bg-gray-800 h-full rounded-lg transition-all duration-300"
              style={{ width: `${Math.max(2, scrollProgress)}%` }}
            />
          </div>
          <div className="hidden md:flex gap-4">
            <button onClick={() => scroll(-1)} aria-label="previous slide"
              className="w-10 h-10 rounded-full border-2 border-[#472ce8] text-[#472ce8] flex items-center justify-center hover:bg-[#472ce8] hover:text-white transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button onClick={() => scroll(1)} aria-label="next slide"
              className="w-10 h-10 rounded-full border-2 border-[#472ce8] text-[#472ce8] flex items-center justify-center hover:bg-[#472ce8] hover:text-white transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* View all */}
        <div className="max-w-[1280px] mx-auto px-6 xl:px-8 w-full">
          <a href="/builders" className="text-[#472ce8] font-semibold text-sm hover:underline">
            View all episodes
          </a>
        </div>

      </div>
    </section>
  );
};

export default BuildersFeaturedList;