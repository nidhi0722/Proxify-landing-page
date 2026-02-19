const stats = [
  {
    id: 1,
    value: "1,000+",
    suffix: null,
    label: "Tech competencies",
    linkText: "See our Skills",
    linkHref: "https://proxify.io/skills",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M2.5 9.5L12 21L21.5 9.5M2.5 9.5L6.5 3H17.5L21.5 9.5M2.5 9.5H21.5M9 9.5L12 21M15 9.5L12 21M6.5 3L9 9.5M17.5 3L15 9.5"
          stroke="url(#grad1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="grad1" x1="2" y1="3" x2="22" y2="21" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#472ce8"/>
            <stop offset="100%" stopColor="#39d87d"/>
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: 2,
    value: "2",
    suffix: "days",
    label: "Average matching time",
    linkText: "See our Matching process",
    linkHref: "/matching",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M6 2h12M6 22h12M7 2v4.5l5 4-5 4V22M17 2v4.5l-5 4 5 4V22"
          stroke="url(#grad2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="grad2" x1="6" y1="2" x2="18" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#472ce8"/>
            <stop offset="100%" stopColor="#39d87d"/>
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: 3,
    value: "6,000+",
    suffix: null,
    label: "Vetted professionals",
    linkText: "See our Vetting process",
    linkHref: "/vetting",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="url(#grad3)" strokeWidth="1.5"/>
        <circle cx="12" cy="12" r="4" stroke="url(#grad3)" strokeWidth="1.5"/>
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2" stroke="url(#grad3)" strokeWidth="1.5" strokeLinecap="round"/>
        <defs>
          <linearGradient id="grad3" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#472ce8"/>
            <stop offset="100%" stopColor="#39d87d"/>
          </linearGradient>
        </defs>
      </svg>
    ),
  },
];

const CompanyNumbers = () => {
  return (
    <section id="company-numbers" className="py-16 md:py-20 lg:py-24 bg-gray-100">
      <div className="max-w-[1280px] mx-auto px-6 xl:px-8 w-full flex flex-col gap-10 md:gap-12">

        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0f1623]">
            The future of remote tech hiring
          </h2>
        </div>

        {/* Cards */}
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-12">
          {stats.map((stat) => (
            <li
              key={stat.id}
              className="flex flex-col items-center gap-4 rounded-2xl bg-white px-4 py-6 lg:px-6 xl:px-8"
              style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}
            >
              {/* Icon */}
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gray-100">
                {stat.icon}
              </div>

              {/* Content */}
              <div className="flex h-full flex-col items-center gap-4 text-center">
                <div className="flex flex-col gap-1">
                  <p className="text-[40px] xl:text-[48px] font-semibold text-[#0f1623] leading-tight">
                    {stat.value}
                    {stat.suffix && (
                      <span className="text-xl font-normal text-gray-500 ml-1">
                        {stat.suffix}
                      </span>
                    )}
                  </p>
                  <p className="text-gray-900 font-normal">{stat.label}</p>
                </div>

                <a
                  href={stat.linkHref}
                  className="mt-auto text-sm font-semibold text-[#472ce8] hover:text-[#3a23c0] transition-colors tracking-wide"
                >
                  {stat.linkText}
                </a>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
};

export default CompanyNumbers;