import { Icon } from "@iconify/react";

const logos = [
  { alt: "EA", src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,h_132,e_colorize,co_rgb:ffffff/v1758616030/EA.svg" },
  { alt: "Brother", src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,h_132,e_colorize,co_rgb:ffffff/v1755002994/storyblok/logos/brother.svg" },
  { alt: "Pearson", src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,h_132,e_colorize,co_rgb:ffffff/v1758616832/Pearson.svg" },
  { alt: "Network Rail", src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,h_132,e_colorize,co_rgb:ffffff/v1758616932/Network_Rail.svg" },
  { alt: "ASICS", src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,h_132,e_colorize,co_rgb:ffffff/v1764075834/Asics_logo.svg" },
  { alt: "Honeywell", src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,h_132,e_colorize,co_rgb:ffffff/v1755002995/storyblok/logos/honeywell.svg" },
  { alt: "Lufthansa", src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,h_132,e_colorize,co_rgb:ffffff/v1755002994/storyblok/logos/lufthansa.svg" },
  { alt: "PWC", src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,h_132,e_colorize,co_rgb:ffffff/v1755002995/storyblok/logos/pwc.svg" },
  { alt: "Well Pharmacy", src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,h_132,e_colorize,co_rgb:ffffff/v1758617246/Well_pharmacy.svg" },
  { alt: "DCC", src: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fit,q_auto:best,h_132,e_colorize,co_rgb:ffffff/v1758617139/DCC.svg" },
];

const LogoList = ({ ariaHidden = false }) => (
  <ul
    className="animate-marquee flex shrink-0 gap-10 py-4 md:gap-20"
    aria-hidden={ariaHidden}
  >
    {logos.map((logo) => (
      <li
        key={logo.alt}
        className="flex h-11 w-auto shrink-0 items-center justify-center"
      >
        <img
          src={logo.src}
          alt={logo.alt}
          height={44}
          loading="lazy"
          className="h-fit max-h-11 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300"
        />
      </li>
    ))}
  </ul>
);

const TrustedBy = () => {
  return (
    <section className="relative z-10 bg-[#0f1623] text-white pb-6 md:pb-10">
      <div className="max-w-[1280px] mx-auto px-6 xl:px-8 mb-6">
        <p className="md:text-center text-sm font-medium text-gray-300">
          Trusted by 2,500 global companies
        </p>
      </div>

      {/* Marquee container */}
      <div className="relative flex overflow-hidden gap-10 md:gap-20">
        {/* Left fade */}
        <div
          className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #0f1623, transparent)" }}
        />
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 h-full w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #0f1623, transparent)" }}
        />

        <LogoList />
        <LogoList ariaHidden={true} />
      </div>
    </section>
  );
};

export default TrustedBy;