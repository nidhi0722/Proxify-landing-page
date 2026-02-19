import { useState, useEffect, useRef } from "react";
import { navData } from "./navData";
import DropdownMenu from "./DropdownMenu";
import MobileMenu from "./MobileMenu";
import LanguageSwitcher from "./LanguageSwitcher";
import logo from "../../assets/logo.svg";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const hoverTimeout = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < lastScrollY || currentScrollY < 10) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setVisible(false);
        setActiveDropdown(null);
      }
      setScrolled(currentScrollY > 10);
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleMouseEnter = (id) => {
    clearTimeout(hoverTimeout.current);
    setActiveDropdown(id);
  };

  const handleMouseLeave = () => {
    hoverTimeout.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  const isAtTop = !scrolled;
  const textColor = isAtTop ? "text-white" : "text-[#0f1623]";
  const bgClass = isAtTop ? "bg-transparent" : "bg-white shadow-md";

  return (
    <>
      <header
        className={`fixed left-0 top-0 w-full z-50 transition-all duration-300 ${bgClass} ${
          visible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 xl:px-8 flex items-center justify-between gap-6 py-4">

          {/* Logo */}
          <a href="/" className="flex-shrink-0 flex items-center">
            <img
              src={logo}
              alt="Proxify Logo"
              className={`h-8 w-auto transition-all duration-300 ${
                isAtTop ? "brightness-0 invert" : "brightness-0"
              }`}
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center flex-1 justify-between gap-2">
            <ul className="flex items-center gap-1">
              {navData.map((item) => (
                <li
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => item.dropdown && handleMouseEnter(item.id)}
                  onMouseLeave={() => item.dropdown && handleMouseLeave()}
                >
                  {item.dropdown ? (
                    <button
                      className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${textColor} hover:opacity-70`}
                    >
                      {item.label}
                      <svg
                        className={`w-4 h-4 transition-transform ${activeDropdown === item.id ? "rotate-180" : ""}`}
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${textColor} hover:opacity-70`}
                    >
                      {item.label}
                    </a>
                  )}
                  {item.dropdown && activeDropdown === item.id && (
                    <DropdownMenu
                      item={item}
                      onClose={() => setActiveDropdown(null)}
                      onMouseEnter={() => handleMouseEnter(item.id)}
                      onMouseLeave={handleMouseLeave}
                    />
                  )}
                </li>
              ))}
            </ul>

            <ul className="flex items-center gap-3">
              <li>
                <a
                  href="https://career.proxify.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-1.5 text-sm font-medium ${textColor} hover:opacity-70`}
                >
                  Apply as a developer
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="/hiring"
                  className={`px-4 py-2 text-sm font-semibold rounded-full border transition-all duration-200 ${
                    isAtTop
                      ? "bg-white text-[#0f1623] border-white hover:bg-[#c4b5fd] hover:border-[#c4b5fd]"
                      : "bg-[#0f1623] text-white border-[#0f1623] hover:bg-[#c4b5fd] hover:border-[#c4b5fd] hover:text-[#0f1623]"
                  }`}
                >
                  Find a developer
                </a>
              </li>
              <li>
                <a
                  href="https://app.proxify.io/login"
                  className={`px-4 py-2 text-sm font-semibold rounded-full border transition-all duration-200 ${
                    isAtTop
                      ? "border-white text-white hover:bg-white hover:text-[#0f1623]"
                      : "border-[#0f1623] text-[#0f1623] hover:bg-[#0f1623] hover:text-white"
                  }`}
                >
                  Log in
                </a>
              </li>
              <li>
                <LanguageSwitcher isAtTop={isAtTop} />
              </li>
            </ul>
          </nav>

          {/* Mobile right */}
          <div className="flex xl:hidden items-center gap-3">
            <LanguageSwitcher isAtTop={isAtTop} />
            <button
              className={`p-1 ${textColor}`}
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} navData={navData} />
    </>
  );
};

export default Navbar;