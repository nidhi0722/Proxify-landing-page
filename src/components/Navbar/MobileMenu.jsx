import { useState } from "react";
import logo from "../../assets/logo.svg";

const MobileMenu = ({ isOpen, onClose, navData }) => {
  const [openAccordion, setOpenAccordion] = useState(null);
  const toggle = (id) => setOpenAccordion(openAccordion === id ? null : id);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        className={`absolute top-0 left-0 w-full max-w-sm h-full bg-white shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <a href="/" onClick={onClose} className="flex items-center">
            <img
              src={logo}
              alt="Proxify Logo"
              className="h-8 w-auto brightness-0"
            />
          </a>
          <button onClick={onClose} className="text-[#0f1623] p-1" aria-label="Close menu">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto">
          <ul className="divide-y divide-gray-100">
            {navData.map((item) => (
              <li key={item.id}>
                {item.dropdown ? (
                  <div>
                    <button
                      className="w-full flex items-center justify-between px-5 py-4 text-base font-medium text-[#0f1623]"
                      onClick={() => toggle(item.id)}
                    >
                      {item.label}
                      <svg
                        className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                          openAccordion === item.id ? "rotate-180" : ""
                        }`}
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        openAccordion === item.id ? "max-h-[600px]" : "max-h-0"
                      }`}
                    >
                      <div className="pb-3 bg-gray-50">
                        {item.columns.map((col, colIdx) => (
                          <div key={colIdx} className="px-5 pt-3">
                            {col.title && (
                              <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">
                                {col.title}
                              </p>
                            )}
                            <ul className="space-y-1">
                              {col.items.map((navItem, idx) => (
                                <li key={idx}>
                                  
                                  <a
                                    href={navItem.href}
                                    className={`block py-1.5 text-sm text-[#0f1623] hover:text-purple-600 transition-colors ${
                                      navItem.indent ? "pl-4 text-gray-500" : "font-medium"
                                    }`}
                                    onClick={onClose}
                                  >
                                    {navItem.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  
                  <a
                    href={item.href}
                    className="block px-5 py-4 text-base font-medium text-[#0f1623]"
                    onClick={onClose}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom CTAs */}
        <div className="border-t border-gray-100 p-5 space-y-3">
          
          <a
            href="https://career.proxify.io"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-sm font-medium text-[#0f1623]"
            onClick={onClose}
          >
            Apply as a developer
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
          <a
            href="/hiring"
            className="block w-full text-center px-6 py-3 text-sm font-semibold rounded-full bg-[#0f1623] text-white hover:bg-[#c4b5fd] hover:text-[#0f1623] transition-all"
            onClick={onClose}
          >
            Find a developer
          </a>
          <a
            href="https://app.proxify.io/login"
            className="block w-full text-center px-6 py-3 text-sm font-semibold rounded-full border border-[#0f1623] text-[#0f1623] hover:bg-[#0f1623] hover:text-white transition-all"
            onClick={onClose}
          >
            Log in
          </a>
        </div>
      </div>

      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/40 -z-10 ${isOpen ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />
    </div>
  );
};

export default MobileMenu;