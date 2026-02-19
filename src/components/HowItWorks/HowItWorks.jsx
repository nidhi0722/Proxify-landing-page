import step1 from "../../assets/step-1.webp";
import step2 from "../../assets/step-2.webp";
import step3 from "../../assets/step-3.webp";

const steps = [
  {
    id: 1,
    title: "Book a meeting",
    date: "Today, February 18",
    dateHighlight: false,
    description:
      "Share your unique context with us over a 25-minute call, so we can match you with the perfect candidates for your needs.",
    img: step1,
    imgAlt: "Book a meeting",
  },
  {
    id: 2,
    title: "Review your matches",
    date: "Friday, February 20",
    dateHighlight: false,
    description:
      "After an average of 2 days, receive a selection of hand-picked, ready-to-work specialists, with direct access to booking a call to interview them.",
    img: step2,
    imgAlt: "Review your matches",
  },
  {
    id: 3,
    title: "Start working together",
    date: "Wednesday, March 04",
    dateHighlight: true,
    description:
      "Integrate your new team members in 2 weeks or less. We'll handle HR and admin, so you don't lose momentum.",
    img: step3,
    imgAlt: "Start working together",
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="py-16 md:py-20 lg:py-24 bg-gray-100"
    >
      <div className="max-w-[1280px] mx-auto px-6 xl:px-8 w-full">

        {/* Header */}
        <div className="md:text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0f1623] mb-4">
            How it works
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            We combine best of AI-technology and our team's deep expertise to deliver hand-picked talent in just a few days.
            <br className="hidden md:block" />
            Get started in just three simple steps.
          </p>
        </div>

        {/* Steps */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12 lg:gap-0 mb-10 lg:mb-12 md:mx-auto md:max-w-[522px] lg:max-w-full">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className="relative flex flex-1 flex-col items-center"
            >
              {/* Step number + title */}
              <div className="mb-2 flex w-full items-center gap-3 md:justify-center">
                <p className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0f1623] font-semibold text-white text-sm">
                  {step.id}
                </p>
                <h3 className="text-lg font-semibold text-[#0f1623]">
                  {step.title}
                </h3>
              </div>

              {/* Image container */}
              <div className="relative mt-6 mb-2 lg:mb-8 w-full flex items-center justify-center">

                <div className="rounded-[24px] px-6 py-5 flex items-center justify-center min-h-[160px] w-full max-w-[280px]">
                  <img
                    src={step.img}
                    alt={step.imgAlt}
                    className="max-h-[150px] w-full object-contain"
                    loading="lazy"
                  />
                </div>

                {/* Arrow */}
                {index < steps.length - 1 && (
                  <div
                    className="hidden lg:flex absolute items-center"
                    style={{
                      left: "calc(50% + 100px)",
                      top: "40%",
                      transform: "translateY(-50%)",
                      width: "100px",
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="100%"
                      height="13"
                      viewBox="0 0 140 13"
                      fill="none"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M0 6.5H138M138 6.5L132 1M138 6.5L132 12"
                        stroke="#949BAD"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </div>

              {/* Date */}
              <div
                className={`mb-4 flex w-full items-center gap-2 md:justify-center ${
                  step.dateHighlight ? "text-[#472ce8]" : ""
                }`}
              >
                {step.dateHighlight && (
                  <div className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-[#a78bfa]">
                    <div className="h-1.5 w-1.5 rounded-full bg-[#472ce8]" />
                  </div>
                )}
                <p
                  className={`text-sm font-semibold ${
                    step.dateHighlight ? "text-[#472ce8]" : "text-[#0f1623]"
                  }`}
                >
                  {step.date}
                </p>
              </div>

              {/* Description */}
              <p className="text-left text-gray-600 md:text-center text-sm leading-relaxed max-w-[340px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

                {/* CTA */}
        <div className="flex flex-col items-center justify-center gap-2">
          <a
            href="/hiring"
            className="group w-full md:w-fit px-8 py-3 rounded-full bg-[#472ce8] text-white font-semibold text-sm transition-all flex items-center justify-center gap-3 hover:bg-[#c4b5fd] hover:text-[#0f1623]"
          >
            Find a developer
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
            >
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <p className="text-sm text-gray-600">
            Hire top-tier, vetted talent. Fast.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;