import { useState, useEffect, useRef } from "react";

const stacks = [
  "React", "Vue.js", "Angular", "Node.js", "Python", "Java", "PHP",
  ".NET", "Ruby on Rails", "Flutter", "Swift", "Kotlin", "Go", "Rust",
  "TypeScript", "GraphQL", "AWS", "Azure", "DevOps", "Data Science",
  "Machine Learning", "Blockchain", "Salesforce", "SAP", "WordPress",
];

const StackSelector = () => {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const [search, setSearch] = useState("");
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const proxyWaySection = document.getElementById("proxify-way-section");
      const faqSection = document.getElementById("faq");

      if (!proxyWaySection) return;

      const proxyWayRect = proxyWaySection.getBoundingClientRect();
      const scrolledPastStart = proxyWayRect.bottom < 0;

      // Hide when FAQ section scrolls into view
      let scrolledPastFaq = false;
      if (faqSection) {
        const faqRect = faqSection.getBoundingClientRect();
        scrolledPastFaq = faqRect.bottom < 0;
      }

      setVisible(scrolledPastStart && !scrolledPastFaq);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filtered = stacks.filter((s) =>
    s.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (stack) => {
    setSelected(stack);
    setOpen(false);
    setSearch("");
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 md:bottom-4 left-0 right-0 z-40 w-full">

      {/* Desktop pill */}
      <div
        className="hidden md:flex mx-auto w-fit items-center gap-6 rounded-full bg-white/80 backdrop-blur-md py-3 pl-8 pr-4"
        style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}
      >
        <div className="flex items-center gap-3">
          <p className="text-sm font-medium text-[#0f1623] shrink-0">I'm looking for a</p>

          <div className="relative" ref={dropdownRef}>
            <div className="relative h-12 w-[200px]" onClick={() => setOpen(!open)}>
              <input
                type="text"
                placeholder="select stack"
                value={open ? search : selected}
                onChange={(e) => setSearch(e.target.value)}
                onClick={(e) => { e.stopPropagation(); setOpen(true); }}
                className="w-full h-full rounded-full border border-gray-200 bg-white px-4 pr-10 text-sm text-[#0f1623] placeholder-gray-400 outline-none cursor-pointer"
                readOnly={!open}
              />
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none"
                className={`absolute right-4 top-1/2 -translate-y-1/2 transition-transform duration-200 pointer-events-none ${open ? "rotate-180" : ""}`}>
                <path d="M5 8.27246L10 13.2725L15 8.27246" stroke="#667085" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            {open && (
              <div className="absolute bottom-14 left-0 w-[220px] bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                <div className="max-h-60 overflow-y-auto py-2">
                  {filtered.length > 0 ? filtered.map((stack) => (
                    <div key={stack} onClick={() => handleSelect(stack)}
                      className={`px-4 py-2.5 text-sm cursor-pointer hover:bg-gray-50 transition-colors ${selected === stack ? "text-[#472ce8] font-medium" : "text-[#0f1623]"}`}>
                      {stack}
                    </div>
                  )) : (
                    <div className="px-4 py-2.5 text-sm text-gray-400">No results found</div>
                  )}
                </div>
              </div>
            )}
          </div>

          <p className="text-sm font-medium text-[#0f1623] shrink-0">expert.</p>
        </div>

        <a href="/hiring"
          className="h-11 px-8 py-2.5 rounded-full text-sm font-semibold text-white bg-[#472ce8] hover:bg-[#c4b5fd] hover:text-[#0f1623] transition-colors">
          Get started
        </a>
      </div>

      {/* Mobile full-width bar */}
      <div className="block md:hidden bg-white/80 backdrop-blur-md py-4 px-6"
        style={{ boxShadow: "0 -4px 16px rgba(0,0,0,0.08)" }}>
        <a href="/hiring"
          className="block w-full text-center h-11 py-2.5 rounded-full text-sm font-semibold text-white bg-[#472ce8] hover:bg-[#c4b5fd] hover:text-[#0f1623] transition-colors">
          Hire an expert
        </a>
      </div>
    </div>
  );
};

export default StackSelector;