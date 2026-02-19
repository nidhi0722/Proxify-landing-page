const teamMembers = [
  {
    id: 1,
    name: "Rafael Weiss",
    role: "Client Engineer",
    img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_216,h_216/v1/storyblok/staff/rafael-weiss.jpg",
    description: "Takes the time to thoroughly understand your technical challenges. With their expertise, you get the best-fit professionals, ready to solve your toughest challenges on your roadmap, fast.",
    skills: [
      { img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,w_64,h_64/v1/app/images/skills/BTevMmWFTitjxCRGK91xINfTYd7gA4vnTCLkY1q2.png", alt: ".NET" },
      { img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,w_64,h_64/v1/app/images/skills/m7Skelg93WZnzNWvexzWnyhdAXGPjv3N9RnkMeGh.svg", alt: "React.js" },
      { img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,w_64,h_64/v1/app/images/skills/G8pAcgfjB04Q3ziorQhqQPX98Mh5l6QuP3s3nPhI.png", alt: "Python" },
      { img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,w_64,h_64/v1/app/images/skills/7buynaTYKioQpzQ5de1f66DN6Nsb92LMQ5axjLe3.png", alt: "JavaScript" },
    ],
    extraSkills: 40,
    flag: null,
  },
  {
    id: 2,
    name: "Sam Hewitt",
    role: "Client Manager",
    img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_216,h_216/v1/storyblok/staff/sam-hewitt.jpg",
    description: "Your long-term partner, offering personal support in onboarding, HR and admin to manage your Proxify developers.",
    skills: [],
    extraSkills: null,
    flag: "🇬🇧",
  },
];

const DreamTeam = () => {
  return (
    <section id="dedicated-team" className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 xl:px-8 w-full">

        {/* Header */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#0f1623] mb-10 md:mb-12">
          Meet your dedicated dream team
        </h2>

        {/* Cards — flex wrap, 2 per row on sm+, 3 on lg+ */}
        <div className="flex flex-wrap gap-6 lg:gap-8">

          {/* Team member cards */}
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="flex flex-col gap-6 rounded-2xl bg-gray-100 px-6 py-8 md:p-8
                         basis-full sm:basis-[calc(50%-12px)] lg:basis-[calc(33.333%-22px)]"
            >
              {/* Avatar */}
              <img
                src={member.img}
                alt={member.name}
                width={144}
                height={144}
                className="w-36 h-36 rounded-full object-cover object-top"
                loading="lazy"
              />

              {/* Name + role + skills */}
              <div className="flex flex-col gap-4">
                <div>
                  <p className="font-semibold text-[#0f1623] text-base">{member.name}</p>
                  <p className="text-sm text-gray-600">{member.role}</p>
                </div>

                {/* Skills */}
                {member.skills.length > 0 && (
                  <div className="flex items-center gap-3 flex-wrap">
                    {member.skills.map((skill) => (
                      <span
                        key={skill.alt}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white"
                      >
                        <img
                          src={skill.img}
                          alt={skill.alt}
                          width={16}
                          height={16}
                          loading="lazy"
                        />
                      </span>
                    ))}
                    {member.extraSkills && (
                      <span className="flex h-8 min-w-8 items-center justify-center rounded-full bg-white px-2 py-1.5 text-sm text-gray-500">
                        +{member.extraSkills}
                      </span>
                    )}
                  </div>
                )}

                {/* Flag */}
                {member.flag && (
                  <div className="text-2xl">{member.flag}</div>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed">
                {member.description}
              </p>
            </div>
          ))}

          {/* CTA card — no bg on mobile, has bg + shadow on lg */}
          <div className="flex flex-col justify-center gap-6 rounded-2xl pb-8
                          basis-full sm:basis-full lg:basis-[calc(33.333%-22px)]
                          lg:bg-white lg:shadow-md lg:px-6 lg:py-8">

            {/* Diamond icon — desktop only */}
            <div className="hidden lg:flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path
                  d="M2.5 9.5L12 21L21.5 9.5M2.5 9.5L6.5 3H17.5L21.5 9.5M2.5 9.5H21.5M9 9.5L12 21M15 9.5L12 21M6.5 3L9 9.5M17.5 3L15 9.5"
                  stroke="#472ce8"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <p className="text-2xl font-bold text-[#0f1623] leading-snug">
              Exceptional personal service, tailored at every step—because you deserve nothing less.
            </p>

            <div>
              <a
                href="/hiring"
                className="block w-full md:w-fit text-center px-8 py-3 rounded-full bg-[#472ce8] text-white text-sm font-semibold hover:bg-[#c4b5fd] hover:text-[#0f1623] transition-colors"
              >
                Book a call
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DreamTeam;