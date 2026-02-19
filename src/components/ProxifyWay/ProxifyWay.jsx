import { useState } from "react";

const cards = [
  {
    id: 1,
    title: "A core team member, not just a freelancer",
    description: "Proxify developers are vetted to ensure they can deliver quality on business-critical code, no different to your in-house staff.",
    btnText: "See vetting process",
    btnHref: "/vetting",
    bg: "#e8e8f0",
    img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,w_580,h_820/v1756394608/storyblok/proxify-way/core-team-member.png",
    imgAlt: "A core team member, not just a freelancer",
    imgW: 290,
    imgH: 410,
    row: 1,
  },
  {
    id: 2,
    title: "Competence over logos on CVs",
    description: "Too many employers equate big tech experience on a developer's CV with guaranteed competence. At Proxify, we know that often this only means access to opportunity and it's our mission to change that.",
    btnText: "See why Proxify",
    btnHref: "/why-proxify",
    bg: "#d4f0e0",
    img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,w_580,h_820/v1756803346/storyblok/proxify-way/competence-over-logos.png",
    imgAlt: "Competence over logos on CVs",
    imgW: 290,
    imgH: 410,
    row: 1,
  },
  {
    id: 3,
    title: "Fair pricing for clients, fair rates for developers",
    description: "Our model of working with top-tier talent remotely across the world is both cost effective for our clients, and lucrative for our developers. Everybody wins.",
    btnText: "See pricing",
    btnHref: "/pricing",
    bg: "#f0f2f5",
    img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,w_580,h_820/v1756394609/storyblok/proxify-way/fair-pricing.png",
    imgAlt: "Fair pricing for clients, fair rates for developers",
    imgW: 290,
    imgH: 410,
    row: 1,
  },
  {
    id: 4,
    title: "Deep expertise",
    description: "We excel in world-class vetting and matching of software developers. We obsess over technical assessment, skill profiling, and matching algorithms to drive success for our clients.",
    btnText: "See matching process",
    btnHref: "/matching",
    bg: "#f0f2f5",
    img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,w_780,h_1000/v1756394608/storyblok/proxify-way/data-expertise.png",
    imgAlt: "Deep expertise",
    imgW: 390,
    imgH: 500,
    row: 2,
  },
  {
    id: 5,
    title: "Technical know-how, with a personal touch",
    description: "When hiring with Proxify, you get tailored, hands-on support from a highly experienced team in your market. From finding the best developers for your needs to HR during ongoing engagements, you're always in safe hands.",
    btnText: "Talk to an expert",
    btnHref: "/expert-form",
    bg: "#e8e8f0",
    img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,w_780,h_1000/v1756394609/storyblok/proxify-way/technical-know-how.png",
    imgAlt: "Technical know-how, with a personal touch",
    imgW: 390,
    imgH: 500,
    row: 2,
  },
];

const row1 = cards.filter((c) => c.row === 1);
const row2 = cards.filter((c) => c.row === 2);

const ProxifyCard = ({ card, isActive, onHover, row }) => {
  const minH = row === 1 ? "360px" : "420px";

  return (
    <div
      onMouseEnter={onHover}
      className="relative overflow-hidden rounded-2xl px-6 py-8 lg:px-8 flex gap-6 cursor-pointer transition-all duration-500 ease-in-out"
      style={{
        backgroundColor: card.bg,
        flex: isActive ? "2 2 0%" : "1 1 0%",
        minWidth: 0,
        minHeight: minH,
      }}
    >
      {/* Text — always visible */}
      <div
        className="flex flex-col justify-between z-10 transition-all duration-500 ease-in-out"
        style={{
          width: isActive ? "55%" : "100%",
          flexShrink: 0,
          minWidth: 0,
        }}
      >
        <div>
          <h3 className="text-xl font-bold text-[#0f1623] leading-snug">
            {card.title}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mt-4">
            {card.description}
          </p>
        </div>
        <div className="mt-8">
          
          <a
            href={card.btnHref}
            className="inline-block px-5 py-2.5 rounded-full border border-[#0f1623] text-[#0f1623] text-sm font-medium hover:bg-[#0f1623] hover:text-white transition-colors whitespace-nowrap"
          >
            {card.btnText}
          </a>
        </div>
      </div>

      {/* Image — only visible on hover */}
      <div
        className="absolute right-0 top-0 h-full overflow-hidden transition-all duration-500 ease-in-out"
        style={{
          width: isActive ? "42%" : "0%",
          opacity: isActive ? 1 : 0,
          pointerEvents: "none",
        }}
      >
        <img
          src={card.img}
          alt={card.imgAlt}
          width={card.imgW}
          height={card.imgH}
          className="h-full w-full object-cover object-top"
          loading="lazy"
        />
      </div>
    </div>
  );
};

const ProxifyWay = () => {
  const [activeRow1, setActiveRow1] = useState(null);
  const [activeRow2, setActiveRow2] = useState(null);

  return (
    <section id="proxify-way-section" className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 xl:px-8 w-full">

        {/* Header */}
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0f1623] mb-4">
            The Proxify way
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Say goodbye to never-ending hiring processes, low employee retention and lack of flexibility.
            <br className="hidden md:block" />
            There is a better way to build a high-performing tech team.
          </p>
        </div>

        {/* Desktop layout */}
        <div className="hidden lg:flex flex-col gap-6">
          {/* Row 1 — 3 cards */}
          <div
            className="flex gap-6"
            onMouseLeave={() => setActiveRow1(null)}
          >
            {row1.map((card) => (
              <ProxifyCard
                key={card.id}
                card={card}
                row={1}
                isActive={activeRow1 !== null && activeRow1 === card.id}
                onHover={() => setActiveRow1(card.id)}
              />
            ))}
          </div>

          {/* Row 2 — 2 wide cards */}
          <div
            className="flex gap-6"
            onMouseLeave={() => setActiveRow2(null)}
          >
            {row2.map((card) => (
              <ProxifyCard
                key={card.id}
                card={card}
                row={2}
                isActive={activeRow2 !== null && activeRow2 === card.id}
                onHover={() => setActiveRow2(card.id)}
              />
            ))}
          </div>
        </div>

        {/* Mobile layout — sticky stacking */}
        <div className="lg:hidden flex flex-col gap-4">
          {cards.map((card) => (
            <div
              key={card.id}
              className="sticky rounded-2xl px-6 py-8 flex flex-col gap-4"
              style={{
                top: `${72 + (card.id - 1) * 14}px`,
                zIndex: card.id,
                backgroundColor: card.bg,
                boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
              }}
            >
              <h3 className="text-xl font-bold text-[#0f1623] leading-snug">
                {card.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {card.description}
              </p>
              
              <a
                href={card.btnHref}
                className="self-start px-5 py-2.5 rounded-full border border-[#0f1623] text-[#0f1623] text-sm font-medium hover:bg-[#0f1623] hover:text-white transition-colors"
              >
                {card.btnText}
              </a>
            </div>
          ))}

          {/* Spacer so last card has room to stack */}
          <div className="h-[400px]" />
        </div>

      </div>
    </section>
    
  );
  
};

export default ProxifyWay;
