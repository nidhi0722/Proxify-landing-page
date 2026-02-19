import { useState } from "react";

const faqs = [
  {
    id: 1,
    question: "How long does it take to get started?",
    answer: "We can match the right developer to your company within days, not weeks or months. We will present as many relevant, pre-vetted candidates as necessary and the choice is always yours.",
  },
  {
    id: 2,
    question: "How can Proxify be sure that it's the developer my company needs?",
    answer: "In short, because our recruitment and vetting process is as comprehensive as it gets. We aim to fully understand our clients' needs before setting out to find and present the right developer.\n\nOnly 2% of the 5000+ applicants we get per month make it all the way through our vetting process: extensive testing of hard and soft skills, using state-of-the-art software, testing for English level and communication skills, as well as thorough technical interviews. All of this enables us to guarantee that you will be presented with a senior, trusted developer who we are confident will be the perfect match for your company.",
  },
  {
    id: 3,
    question: "Do the developers speak English?",
    answer: "Yes, all our developers speak English fluently. They also possess great communication skills. These are a key requirement for us when trying to attract the best developers to join, and it forms an integral part of the vetting process.\n\nFurthermore, our talent acquisition team conducts lengthy interviews to understand if this is a person who would be a good cultural fit for a Western tech team.",
  },
  {
    id: 4,
    question: "What type of technical expertise does Proxify offer?",
    answer: "Our network of senior developers spans a variety of 400+ highly sought-after skills, from backend developers working with PHP, .NET, C#, Python, Ruby, Golang, and Java to frontend developers working with React.js, Vue.js, and Angular amongst others.\n\nWe also work with designers, QAs, DevOps Engineers, Data Scientists, Data Engineers (Apache Spark, Scala, Python), Machine Learning Engineers, and Business Intelligence (Qlik Sense, QlikView, MS Power BI).",
  },
  {
    id: 5,
    question: "Does Proxify take care of leading the project?",
    answer: "Proxify is always at hand to help guide both the developers and clients during a project and to make sure that an effective working relationship is maintained throughout. However, we do not project lead the developer like a traditional agency. Our experience has shown us that the client-developer relationship is much stronger and that productivity increases when it involves direct collaboration. All developers recruited by Proxify are extremely self-going and communicative and are therefore easily integrated into your team.",
  },
  {
    id: 6,
    question: "How many hours per week can I hire Proxify developers?",
    answer: "Proxify offers top developers who are available and keen to work on full-time engagements. However, we understand that this sometimes is not what you're looking for, and we can be flexible, with a minimum commitment of 40 hours per month.",
  },
];

const PlusIcon = ({ isOpen }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
    className="shrink-0 transition-transform duration-300"
    style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}>
    <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const FAQItem = ({ faq }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <li className="border-b border-gray-300 py-6 last:border-none md:py-8">
      <button
        className="flex w-full cursor-pointer items-start justify-between gap-2 text-left transition-colors duration-200 md:gap-4"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="text-base font-semibold text-[#0f1623] md:text-lg">{faq.question}</h3>
        <PlusIcon isOpen={isOpen} />
      </button>
      <div className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: isOpen ? "500px" : "0px", opacity: isOpen ? 1 : 0 }}>
        <div className="mt-2 md:mt-4">
          {faq.answer.split("\n\n").map((para, i) => (
            <p key={i} className={`text-gray-600 text-sm leading-relaxed ${i > 0 ? "mt-3" : ""}`}>
              {para}
            </p>
          ))}
        </div>
      </div>
    </li>
  );
};

const FAQ = () => {
  const leftColumn = faqs.slice(0, 3);
  const rightColumn = faqs.slice(3, 6);

  return (
    <section id="faq" className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 xl:px-8 w-full flex flex-col gap-4 md:gap-6 lg:gap-8">

        <h2 className="text-3xl md:text-4xl font-bold text-[#0f1623]">
          Frequently asked questions
        </h2>

        {/* 
          mobile  (< md):  1 column — all 6 questions stacked
          tablet+ (≥ md):  2 columns — 3 left, 3 right  ← the fix
        */}
        <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
          <ul className="flex flex-col">
            {leftColumn.map((faq) => <FAQItem key={faq.id} faq={faq} />)}
          </ul>
          <ul className="flex flex-col">
            {rightColumn.map((faq) => <FAQItem key={faq.id} faq={faq} />)}
          </ul>
        </div>

      </div>
    </section>
  );
};

export default FAQ;