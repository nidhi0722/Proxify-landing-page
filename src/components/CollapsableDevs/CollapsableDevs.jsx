import { useState, useRef } from "react";

const categories = [
  { id: "software", label: "Software Product Engineering" },
  { id: "data", label: "Data and Artificial Intelligence" },
  { id: "cloud", label: "Cloud and Infrastructure" },
  { id: "qa", label: "Quality assurance" },
  { id: "design", label: "Design" },
];

const allSections = {
  software: [
    {
      id: "backend", title: "Backend",
      tags: [{ label: ".NET", href: "#" }, { label: "PHP", href: "#" }, { label: "Python", href: "#" }, { label: "C#", href: "#" }],
      extraAvatars: [
        { src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_80,h_80/v1/cms/images/members/4jCHdsCdbldiSI9BH1UXULPX3Bsai0UUxOPdt0ci.jpg", alt: "Dmitri D." },
        { src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_80,h_80/v1/cms/images/members/jJiYZBbOi1Xb8Xl1CojH2Gnf8PsffZE59uqPWTsr.jpg", alt: "Muhammad W." },
        { src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_80,h_80/v1/cms/images/members/29lMUeBLxYMI5f8IgdkNlBDYBFmY2QH5sSfUpbta.jpg", alt: "Andrei C." },
      ],
      extraCount: "60+",
      devs: [
        { name: "Francesco C.", flag: "🇮🇹", role: "Software Engineer", skills: [".NET", "C#"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/1iW0W9ZX3NJpQf10NGcxpQJIrYnVPX5iEzqrsMLJ.jpg" },
        { name: "Oleg O.", flag: "🇨🇿", role: "Backend Developer", skills: ["Laravel", "PHP"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/1zKLG9ydDayiZW5JjdHKw4turwEUQ7qJYoMEJL1B.jpg" },
        { name: "Murat B.", flag: "🇬🇧", role: "Fullstack Developer", skills: ["Angular", "TypeScript"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/jTD5IWDTIJfnDCye8VWYfZCwZU2DG88oCym4DKoT.jpg" },
        { name: "Péter V.", flag: "🇭🇺", role: "Backend Developer", skills: ["Java", "Agile"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/Q33919Flt58RGlrrpOU7LErhY3Xtb0iaHp3OP7ff.jpg" },
      ],
    },
    {
      id: "frontend", title: "Frontend",
      tags: [{ label: "React.js", href: "#" }, { label: "Vue.js", href: "#" }, { label: "Angular", href: "#" }, { label: "JavaScript", href: "#" }],
      extraAvatars: [
        { src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_80,h_80/v1/cms/images/members/XijaoPKKRZ1VCc4LuXHS1xODURZeIULkRYmIAyCD.jpg", alt: "Paolo M." },
        { src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_80,h_80/v1/cms/images/members/wg8nu2nu64pTlm4bta2Bc5Tfp36QE3y2olM2ZfiI.jpg", alt: "Alfredo B." },
        { src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_80,h_80/v1/cms/images/members/9G0xRAP9uTOxYKFKZukC3FtgnGDbzTOPPgUOCbAr.jpg", alt: "Alexander K." },
      ],
      extraCount: "100+",
      devs: [
        { name: "Stelios K.", flag: "🇬🇷", role: "Vue.js Developer", skills: ["Node.js", "Vue.js"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/ZjMUy7xFReZJhYXHU0OnwHEB3DRT35rCbr2KxTWd.jpg" },
        { name: "Emanuele P.", flag: "🇨🇭", role: "Frontend Developer", skills: ["CSS", "JavaScript"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/arKZgPE9fkjma8NoGf4nR3TgtdwCEEdcidDXs6Z9.jpg" },
        { name: "Eduard M.", flag: "🇺🇦", role: "Frontend Developer", skills: ["Vue.js", "Shopware"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/TxIwaMFuFUGFCi8wmycC6o92c6GtAFM2whVh1WYT.jpg" },
        { name: "Akin O.", flag: "🇹🇷", role: "Senior Fullstack Developer", skills: ["Vue.js", "React.js"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/XSdJGs0mXQLkENUIyf9n8OmirZNLV5VdlWMcOwg9.jpg" },
      ],
    },
    {
      id: "fullstack", title: "Fullstack",
      tags: [{ label: "Node.js", href: "#" }, { label: ".NET", href: "#" }, { label: "Laravel", href: "#" }, { label: "React.js", href: "#" }],
      extraAvatars: [
        { src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_80,h_80/v1/cms/images/members/88h8YcuepQtd7FbkmXD2xIk9c7p8BpyUsrn6DbxY.jpg", alt: "Fady B." },
        { src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_80,h_80/v1/cms/images/members/unu9pgIXyks2XArrW9A9j6elg7FUMRdDeObKuaBQ.jpg", alt: "Tomasz T." },
        { src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_80,h_80/v1/cms/images/members/mzu6iLZhhqaTis3iddouBe9vAWzzIZDT7IKS2gyr.jpg", alt: "Matic P." },
      ],
      extraCount: "60+",
      devs: [
        { name: "Hasan R.", flag: "🇹🇷", role: "Senior Fullstack Developer", skills: ["HTML / CSS", "JavaScript"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/Q3EpBpLNS4GStQiZZGtDags94B1cNlGMwa9jU2Qc.jpg" },
        { name: "Alexey K.", flag: "🇺🇦", role: "Fullstack Developer", skills: ["JavaScript", "React.js"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/nAM3wZ5urEJSOlQIURoAEJxhm3MaWDoXtBP1OAUE.jpg" },
        { name: "Andrei L.", flag: "🇷🇴", role: "Fullstack Developer", skills: ["JavaScript", "Vue.js"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/Z1uN3wtvoBQWfgBMFjaVXzvucXMdIIgMB9qU4nSd.jpg" },
        { name: "Lucas S.", flag: "🇧🇷", role: "Fullstack Developer", skills: ["ES5/ES6", ".NET framework"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/9jlMXIjDFzxUDcXyAUtl38ZBxc1xBX4KOU41NjuJ.jpg" },
      ],
    },
    {
      id: "mobile", title: "Mobile",
      tags: [{ label: "Flutter", href: "#" }, { label: "Swift", href: "#" }, { label: "Kotlin", href: "#" }, { label: "React Native", href: "#" }, { label: "30+", href: "#" }],
      extraAvatars: [
        { src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_80,h_80/v1/cms/images/members/yM7e9lZD1ykVeHb1yHf7NwQ0MVvPmM5tsvSsPs4k.jpg", alt: "Daniel V." },
        { src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_80,h_80/v1/cms/images/members/RVGIlT4lj2a7VrkufpTyfF0hKXEARO0AasKgPqKK.jpg", alt: "Jovan M." },
        { src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_80,h_80/v1/cms/images/members/vppAXWIhVrYBQjCeq3QfJuygrFciaGaedSFaCWVQ.jpg", alt: "Saed K." },
      ],
      extraCount: "40+",
      devs: [
        { name: "Joe T.", flag: "🇬🇧", role: "Mobile Developer", skills: ["Sketch App", "Digital Ocean"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/D7W7jj700PNuZKyhc5wBKsmkXIISssPiQntyCpgI.jpg" },
        { name: "Moussa B.", flag: "🇹🇳", role: "iOS Developer", skills: ["Swift", "iOS"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/lg8rcKERuFrjpx9XCT8ql8HG02RQWjkM7XBm7zrj.jpg" },
        { name: "Konstantin K.", flag: "🇵🇱", role: "Mobile Developer", skills: ["Firebase", "FlutterFlow"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/BRb3em8DLZWOxisuEJX2AHS36e6IEgA9C6vKatW2.jpg" },
        { name: "Goran D.", flag: "🇷🇸", role: "Senior Android Developer", skills: ["Android", "Java"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/2tN23jkYnho3V8hDfLl4XzrlOurq00G8JhPYyPqs.jpg" },
      ],
    },
  ],
  data: [], cloud: [], qa: [], design: [],
};

// ─── Dev Card ────────────────────────────────────────────────────────────────

const DevCard = ({ dev }) => (
  <div className="relative h-[380px] w-[264px] shrink-0 overflow-hidden rounded-2xl cursor-pointer">
    <img src={dev.img} alt={dev.name} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
    <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,rgba(21,23,47,0) 0%,rgba(21,23,47,0.6) 48.22%)", mixBlendMode: "multiply" }} />
    <div className="absolute bottom-0 w-full z-10" style={{ mixBlendMode: "screen" }}>
      <div className="flex flex-col px-4 pb-6">
        <div className="flex items-center gap-1.5">
          <p className="text-lg font-semibold text-white">{dev.name}</p>
          <span>{dev.flag}</span>
        </div>
        <p className="text-base font-light text-white">{dev.role}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {dev.skills.map(s => (
            <li key={s} className="rounded-2xl bg-gray-900 px-3 py-1">
              <p className="text-sm font-medium text-white">{s}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

// ─── Dev Section ─────────────────────────────────────────────────────────────

const DevSection = ({ section, isOpen, onToggle, innerRef, progress, onScroll }) => (
  <div className="dev-section">
    {/* bg-white card — position:relative so avatars are anchored to IT */}
    <div className="relative bg-white p-6 transition-colors duration-300 hover:bg-gray-50 sm:rounded-2xl lg:p-8">

      {/* Header */}
      <div className="flex w-full cursor-pointer items-start justify-between" onClick={onToggle}>
        <div className="flex w-full flex-col gap-4 md:flex-row md:items-center pr-10 md:pr-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="#472ce8" strokeWidth="1.5"/>
              <path d="M9 9l3 3-3 3M13 15h3" stroke="#39d87d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="font-semibold text-[#0f1623]">{section.title}</span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {section.tags.map(tag => (
              <a key={tag.label} href={tag.href} onClick={e => e.stopPropagation()}
                className="px-3 py-1 rounded-full border border-gray-300 text-xs font-medium text-[#0f1623] hover:border-gray-500 whitespace-nowrap">
                {tag.label}
              </a>
            ))}
          </div>
        </div>
        <button className="shrink-0 mt-0.5" aria-label={isOpen ? "Collapse" : "Expand"}>
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none"
            className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
            <path d="M6 9l6 6 6-6" stroke="#0f1623" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Expandable */}
      {isOpen && (
        <div className="mt-6">
          {/* Slider — no position:relative here, so avatars don't clip with it */}
          <div
            ref={innerRef}
            onScroll={onScroll}
            className="flex gap-6 overflow-x-auto scroll-smooth xl:gap-8"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {section.devs.map(dev => <DevCard key={dev.name} dev={dev} />)}
          </div>

          {/* Progress bar */}
          <div className="mt-6 flex min-h-8 items-center xl:hidden">
            <div className="h-1 flex-grow overflow-hidden rounded-lg bg-gray-300">
              <div className="h-full rounded-lg bg-gray-800 transition-all duration-200"
                style={{ width: `${Math.max(2, progress)}%` }} />
            </div>
          </div>
        </div>
      )}

      {/* Stacked avatars — absolute on bg-white container (position:relative), 2xl only */}
      {isOpen && (
        <div className="absolute right-0 top-[138px] hidden p-1 pt-3 2xl:block">
          {section.extraAvatars.map(a => (
            <div key={a.alt} className="relative mt-[-12px] h-11 w-11 rounded-full border-2 border-white">
              <img src={a.src} alt={a.alt} width={40} height={40}
                className="rounded-full w-full h-full object-cover" loading="lazy" />
            </div>
          ))}
          <div className="relative mt-[-12px] z-[2] flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-gray-200 text-sm font-medium text-gray-600">
            {section.extraCount}
          </div>
        </div>
      )}

    </div>
  </div>
);

// ─── Main ────────────────────────────────────────────────────────────────────

const CollapsableDevs = () => {
  const [activeCategory, setActiveCategory] = useState("software");
  const [openSection, setOpenSection] = useState("backend");
  const [progressMap, setProgressMap] = useState({});
  // Store actual DOM refs per section id
  const sliderRefs = useRef({});

  const sections = allSections[activeCategory] || [];

  const handleToggle = id => setOpenSection(prev => prev === id ? null : id);

  const handleCategoryChange = id => {
    setActiveCategory(id);
    const first = allSections[id]?.[0];
    setOpenSection(first?.id ?? null);
  };

  const updateProgress = id => {
    const el = sliderRefs.current[id];
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgressMap(prev => ({ ...prev, [id]: max > 0 ? (el.scrollLeft / max) * 100 : 0 }));
  };

  // ← → chevrons in mobile nav scroll the currently open section's cards
  const scrollCards = dir => {
    const el = sliderRefs.current[openSection];
    if (!el) return;
    el.scrollBy({ left: dir * 290, behavior: "smooth" });
    setTimeout(() => updateProgress(openSection), 350);
  };

  return (
    <section className="bg-gray-100 py-16 md:py-20 lg:py-24">

      <div className="max-w-[1280px] mx-auto px-6 xl:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0f1623] mb-10 md:text-center">
          Discover our trusted tech experts
        </h2>
      </div>

      {/* Desktop tabs */}
      <nav className="hidden lg:block max-w-[1280px] mx-auto px-6 xl:px-8 mb-10">
        <ul className="flex gap-2 border-b-[1.5px] border-gray-300">
          {categories.map(cat => (
            <li key={cat.id} onClick={() => handleCategoryChange(cat.id)}
              className={`relative flex flex-1 flex-col items-center gap-2 px-3 pb-3.5 pt-2 cursor-pointer
                ${activeCategory === cat.id ? "text-[#0f1623]" : "text-gray-500 hover:text-gray-900"}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                className={`transition-opacity ${activeCategory === cat.id ? "opacity-100" : "opacity-30"}`}>
                <rect x="3" y="3" width="18" height="18" rx="2" stroke="#472ce8" strokeWidth="1.5"/>
                <path d="M8 12h8M12 8v8" stroke="#39d87d" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span className="text-center text-sm font-semibold">{cat.label}</span>
              {activeCategory === cat.id && <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0f1623]" />}
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile tabs — ← → scroll the open section's card slider */}
      <nav className="lg:hidden mb-8">
        <div className="flex w-full items-center border-b border-gray-300">

          {/* LEFT — scrolls cards */}
          <button
            className="flex h-[50px] w-8 shrink-0 items-center justify-center border-r border-gray-300 text-gray-400"
            onClick={() => scrollCards(-1)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>

          <ul className="flex w-full items-center gap-5 overflow-x-auto px-4" style={{ scrollbarWidth: "none" }}>
            {categories.map(cat => (
              <li key={cat.id} onClick={() => handleCategoryChange(cat.id)}
                className={`relative h-[50px] shrink-0 pb-2 text-sm font-semibold cursor-pointer flex items-end whitespace-nowrap
                  ${activeCategory === cat.id ? "text-[#0f1623]" : "text-gray-500"}`}>
                {cat.label}
                {activeCategory === cat.id && <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0f1623]" />}
              </li>
            ))}
          </ul>

          {/* RIGHT — scrolls cards */}
          <button
            className="flex h-[50px] w-8 shrink-0 items-center justify-center border-l border-gray-300 text-gray-400"
            onClick={() => scrollCards(1)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>

        </div>
      </nav>

      {/* Sections */}
      <div className="flex flex-col gap-6">
        {sections.length > 0 ? sections.map(section => (
          <div key={section.id} className="max-w-[1280px] mx-auto w-full px-0 sm:px-6 xl:px-8">
            <DevSection
              section={section}
              isOpen={openSection === section.id}
              onToggle={() => handleToggle(section.id)}
              // innerRef stores DOM node directly in sliderRefs.current[id]
              innerRef={el => { sliderRefs.current[section.id] = el; }}
              progress={progressMap[section.id] ?? 0}
              onScroll={() => updateProgress(section.id)}
            />
          </div>
        )) : (
          <div className="max-w-[1280px] mx-auto px-6 xl:px-8 py-16 text-center text-gray-400 text-sm">
            Coming soon
          </div>
        )}
      </div>

    </section>
  );
};

export default CollapsableDevs;