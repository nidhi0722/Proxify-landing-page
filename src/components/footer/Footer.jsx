import { useState, useEffect, useRef } from "react";
import logo from "../../assets/logo.svg";

const navLinks = [
  {
    heading: "Why Proxify",
    links: [
      { label: "Speed", href: "/why-proxify#speed" },
      { label: "Quality", href: "/why-proxify#quality" },
      { label: "Transparency", href: "/why-proxify#transparency" },
      { label: "Flexibility", href: "/why-proxify#flexibility" },
      { label: "Cost-effectiveness", href: "/why-proxify#cost_effectiveness" },
    ],
  },
  {
    heading: "Pricing",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/pricing#faq" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", href: "/company" },
      { label: "Careers", href: "https://proxify.io/internal-careers" },
      { label: "Enterprise", href: "/enterprise" },
      { label: "Vetting", href: "/vetting" },
      { label: "Matching", href: "/matching" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Skills explorer", href: "https://proxify.io/skills" },
      { label: "Blog", href: "https://proxify.io/articles" },
      { label: "Builders podcast", href: "/builders" },
      { label: "Knowledge base", href: "https://proxify.io/knowledge-base" },
      { label: "FAQs", href: "https://proxify.io/faq" },
      { label: "Referral Program", href: "https://proxify.io/referral" },
      { label: "Apply as a developer", href: "https://career.proxify.io" },
    ],
  },
];

const legalLinks = [
  { label: "Impressum", href: "/impressum" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Accessibility Statement", href: "/accessibility-statement" },
  { label: "Referral Terms & Conditions", href: "/referral/terms-conditions-ab" },
];

const languages = [
  { code: "en", label: "English", href: "/", flag: "🇬🇧" },
  { code: "sv", label: "Svenska", href: "/sv", flag: "🇸🇪" },
  { code: "da", label: "Dansk", href: "/da", flag: "🇩🇰" },
  { code: "nl", label: "Dutch", href: "/nl", flag: "🇳🇱" },
  { code: "de", label: "Deutsch", href: "/de", flag: "🇩🇪" },
  { code: "fr", label: "Français", href: "/fr", flag: "🇫🇷" },
  { code: "no", label: "Norsk", href: "/no", flag: "🇳🇴" },
  { code: "fi", label: "Suomi", href: "/fi", flag: "🇫🇮" },
];

// ─── Proper brand social icons ────────────────────────────────────────────────

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
  </svg>
);

const SpotifyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

// ─── Language Switcher — white dropdown, outside-click close ─────────────────

const LangSwitcher = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>

      {open && (
        <div className="absolute bottom-full mb-2 left-0 z-50 min-w-[180px] rounded-xl bg-white py-2 shadow-2xl border border-gray-100">
          {languages.map((lang) => (
            <a
              key={lang.code}
              href={lang.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors"
            >
              <span className="text-base leading-none">{lang.flag}</span>
              <span>{lang.label}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

// ─── Footer ───────────────────────────────────────────────────────────────────

const Footer = () => (
  <footer className="w-full bg-[#0f1623] pb-10 pt-12 text-white lg:pb-12 lg:pt-16 border-none outline-none">

    {/* Main grid */}
    <div className="max-w-[1280px] mx-auto px-6 xl:px-8 w-full flex flex-col justify-between gap-12 lg:flex-row">

      {/* Left — logo + contact + socials */}
      <div className="flex flex-col gap-8">

        {/* Logo from assets — brightness-0 invert makes any colored SVG white */}
        <a href="/">
          <img
            src={logo}
            alt="Proxify"
            className="h-8 w-auto brightness-0 invert"
          />
        </a>

        <div className="flex flex-col gap-1">
          <a href="tel:+441344953203" className="text-white hover:text-gray-300 transition-colors">
            +44 1344 953 203
          </a>
          <a href="mailto:hello@proxify.io" className="text-white hover:text-gray-300 transition-colors">
            hello@proxify.io
          </a>
        </div>

        <p className="font-semibold text-white">
          207 Regent Street, Suite 8<br />
          Third Floor, London
        </p>

        <ul className="flex items-center gap-5">
          {[
            { href: "https://www.linkedin.com/company/proxify-se/", icon: <LinkedInIcon />, label: "LinkedIn" },
            { href: "https://www.facebook.com/proxifyab/", icon: <FacebookIcon />, label: "Facebook" },
            { href: "https://instagram.com/proxify.developers", icon: <InstagramIcon />, label: "Instagram" },
            { href: "https://podcasters.spotify.com/pod/show/builders-by-proxify", icon: <SpotifyIcon />, label: "Spotify" },
            { href: "https://www.youtube.com/@proxify.developers", icon: <YoutubeIcon />, label: "YouTube" },
          ].map(({ href, icon, label }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="text-white hover:text-gray-400 transition-colors">
                {icon}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Right — nav columns */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-4 sm:gap-12 lg:gap-16">
        {navLinks.map((col) => (
          <ul key={col.heading} className="flex flex-col gap-3">
            <li>
              <p className="font-semibold text-white text-sm">{col.heading}</p>
            </li>
            {col.links.map((link) => (
              <li key={link.label}>
                <a href={link.href}
                  className="text-gray-400 hover:text-white transition-colors text-sm font-light">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>

    {/* Bottom bar */}
    <div className="max-w-[1280px] mx-auto px-6 xl:px-8 w-full mt-12 flex flex-col justify-between gap-6 border-t border-gray-700 pt-10 lg:flex-row lg:items-center">
      <LangSwitcher />
      <ul className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:gap-6">
        {legalLinks.map((link) => (
          <li key={link.label}>
            <a href={link.href}
              className="text-gray-400 hover:text-white transition-colors text-sm font-light">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>

  </footer>
);

export default Footer;