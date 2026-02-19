import { useState, useRef, useEffect } from "react";
import { languages } from "./navData";

const LanguageSwitcher = ({ isAtTop }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const textColor = isAtTop ? "text-white" : "text-[#0f1623]";

  return (
    <div ref={ref} className="relative">
      <button
        className={`flex items-center gap-1 p-1 transition-colors duration-200 ${textColor} hover:opacity-80`}
        onClick={() => setOpen(!open)}
        aria-label="Select language"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="12" r="9" />
          <path strokeLinecap="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 010 18M12 3a15 15 0 000 18" />
        </svg>
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-lg border border-gray-100 py-2 min-w-[160px] z-50">
          {languages.map((lang) => (
            <a
              key={lang.code}
              href={lang.href}
              className="flex items-center gap-3 px-4 py-2 text-sm text-[#0f1623] hover:bg-gray-50 transition-colors"
              onClick={() => setOpen(false)}
            >
              <span className="text-lg">{lang.flag}</span>
              <span className="font-medium">{lang.label}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;