import React from 'react';

const Review = () => {
  // Scrolling reviews - displayed in bento grid
  const scrollingReviews = [
    {
      id: 1,
      title: "100% positive experience",
      text: "Proxify is now my favorite consulting agency and I wish every agency operated like this!.",
      author: "Imran Brown",
      role: "Founder & CTO | Slatewell",
      avatar: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_150,h_150/v1/storyblok/client-reviews/imran-brown.jpg",
      featured: true
    },
    {
      id: 2,
      title: null,
      text: "The whole package of end-to-end recruitement. Proxify has it all.",
      author: "David Adewunmi",
      role: "Manager & Lead AI Business Architect | Crowe Foederer",
      avatar: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_150,h_150/v1766143242/David_Adewunmi.jpg",
      isTrustpilot: true
    },
    {
      id: 3,
      title: "Exceeding expectations",
      text: "It's hard to put into words how well our contractor is working out. His contributions are so valuable and his communication exceeds my expectations.",
      author: "Laura Facciani",
      role: "Director of Product | Broadway Media",
      avatar: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_150,h_150/v1/storyblok/client-reviews/laura-facciani.jpg"
    },
    {
      id: 4,
      title: null,
      text: "Proxify can find very skilled professionals in a very short time. I think any enterprise can benefit from that.",
      author: "Kris Huybs",
      role: "ICT Director | Intero/The Sniffers",
      avatar: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_150,h_150/v1766143884/Screenshot_2025-12-19_at_13.28.09.png"
    }
  ];

  // Sticky reviews - displayed below
  const stickyReviews = [
    {
      id: 5,
      title: "Our Client Manager, Seah, is awesome",
      text: "We found quality talent for our needs. The developers are knowledgeable and offer good insights.",
      author: "Charlene Coleman",
      role: "Fractional VP, Marketing | Next2Me",
      avatar: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_150,h_150/v1/storyblok/client-reviews/charlene-coleman.jpg"
    },
    {
      id: 6,
      title: null,
      text: "The impact on the team has been great. We had very strong hires through Proxify. We onboarded professionals who really helped guide us towards a solid solution.",
      author: "Stef Traa",
      role: "Cofounder | Droppie",
      avatar: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_150,h_150/v1766144996/Patrick_In_der_Maur.jpg"
    },
    {
      id: 7,
      title: null,
      text: "I would absolutely recommend Proxify to other companies. As long as you want flexibility and someone who can be there for a long time, Proxify can help you find people who fit into the team very smoothly.",
      author: "Christian Elfving Hauan",
      role: "Deputy CEO and Interim CPTO | SweetSpot",
      avatar: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_150,h_150/v1766143554/Screenshot_2025-12-19_at_13.25.39.png"
    },
    {
      id: 8,
      title: null,
      text: "Working with the team at Proxify has been a great experience. They are knowledgeable on both the staffing end and our business.",
      author: "Patrick in de Maur",
      role: "Director and Product Manager | Dotlab",
      avatar: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_150,h_150/v1766147071/Stef_Traa.jpg"
    }
  ];

  // Trustpilot SVG
  const TrustpilotSVG = () => (
    <svg width="115" height="29" viewBox="0 0 115 29" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g id="Trustpilot">
        <path id="Trustpilot_2" fillRule="evenodd" clipRule="evenodd" d="M41.3568 10.0688V12.2227H36.8891V24.3306H34.4323V12.2227H29.9844V10.0688H41.3568ZM42.9716 14.0042V15.997H43.0112C43.0805 15.7152 43.2093 15.4434 43.3975 15.1818C43.5858 14.9201 43.8136 14.6685 44.0811 14.4571C44.3485 14.2357 44.6457 14.0646 44.9726 13.9237C45.2996 13.7928 45.6364 13.7224 45.9732 13.7224C46.2307 13.7224 46.419 13.7324 46.518 13.7425C46.5642 13.7472 46.6103 13.7541 46.6575 13.7611C46.7115 13.7691 46.7669 13.7774 46.8251 13.7828V15.9769C46.6666 15.9467 46.5081 15.9265 46.3397 15.9064C46.1713 15.8863 46.0128 15.8762 45.8543 15.8762C45.4779 15.8762 45.1212 15.9567 44.7844 16.1077C44.4476 16.2587 44.1603 16.4902 43.9127 16.7821C43.665 17.084 43.4669 17.4463 43.3183 17.8892C43.1697 18.332 43.1004 18.8353 43.1004 19.409V24.3206H40.8615V14.0042L42.9716 14.0042ZM54.9186 24.3306H57.1178V14.0142H54.879V20.0028C54.879 20.4054 54.8393 20.7778 54.7502 21.12C54.661 21.4622 54.5223 21.7641 54.3242 22.0057C54.136 22.2573 53.8784 22.4485 53.5614 22.5995C53.2444 22.7505 52.8581 22.8209 52.3826 22.8209C51.7684 22.8209 51.283 22.6297 50.9462 22.2573C50.5994 21.8849 50.431 21.2408 50.431 20.3349V14.0042H48.1922V20.5563C48.1922 21.9151 48.4894 22.9316 49.0838 23.606C49.6782 24.2803 50.649 24.6124 51.9863 24.6124C52.551 24.6124 53.1057 24.4514 53.6506 24.1394C54.1954 23.8274 54.6016 23.4147 54.879 22.8914H54.9186V24.3306ZM60.9317 21.0193C61.0011 21.6836 61.2487 22.1466 61.6747 22.4183C62.1106 22.68 62.6257 22.8209 63.23 22.8209C63.438 22.8209 63.6758 22.8008 63.9433 22.7706C64.2107 22.7404 64.4683 22.6699 64.6961 22.5794C64.9339 22.4888 65.1221 22.3479 65.2806 22.1667C65.4292 21.9855 65.4986 21.7541 65.4886 21.4622C65.4787 21.1703 65.3698 20.9287 65.1716 20.7476C64.9735 20.5563 64.7259 20.4154 64.4188 20.2947C64.1117 20.1839 63.7649 20.0833 63.3687 20.0028C63.044 19.9368 62.7194 19.8641 62.3892 19.7901L62.17 19.7411C61.754 19.6505 61.3478 19.5297 60.9615 19.3989C60.5751 19.2681 60.2284 19.0869 59.9213 18.8554C59.6142 18.634 59.3665 18.3421 59.1882 17.9898C59 17.6376 58.9108 17.2048 58.9108 16.6814C58.9108 16.1178 59.0495 15.6548 59.317 15.2723C59.5845 14.8899 59.9312 14.5879 60.3374 14.3564C60.7534 14.125 61.2091 13.9639 61.7143 13.8633C62.2196 13.7727 62.705 13.7224 63.1607 13.7224C63.6857 13.7224 64.1909 13.7828 64.6664 13.8935C65.1419 14.0042 65.5778 14.1853 65.9641 14.447C66.3505 14.6986 66.6675 15.0308 66.9251 15.4334C67.1826 15.836 67.3411 16.3291 67.4105 16.9028H65.0726C64.9636 16.3593 64.7259 15.9869 64.3395 15.8058C63.9532 15.6145 63.5074 15.524 63.0121 15.524C62.8536 15.524 62.6653 15.534 62.4474 15.5642C62.2295 15.5944 62.0313 15.6447 61.8332 15.7152C61.645 15.7856 61.4865 15.8964 61.3478 16.0373C61.219 16.1782 61.1497 16.3593 61.1497 16.5908C61.1497 16.8726 61.2487 17.0941 61.437 17.2652C61.6252 17.4363 61.8728 17.5772 62.1799 17.6979C62.487 17.8087 62.8338 17.9093 63.23 17.9898C63.5409 18.053 63.8579 18.1224 64.181 18.1931L64.4485 18.2515C64.8546 18.3421 65.2509 18.4629 65.6471 18.5937C66.0434 18.7246 66.3901 18.9057 66.6972 19.1372C67.0043 19.3687 67.252 19.6505 67.4402 19.9927C67.6284 20.3349 67.7275 20.7677 67.7275 21.2709C67.7275 21.8849 67.5888 22.3982 67.3114 22.831C67.034 23.2537 66.6774 23.606 66.2415 23.8677C65.8056 24.1293 65.3103 24.3306 64.7754 24.4514C64.2404 24.5722 63.7055 24.6326 63.1805 24.6326C62.5366 24.6326 61.9422 24.5621 61.3973 24.4112C60.8525 24.2602 60.377 24.0388 59.9807 23.7469C59.5845 23.4449 59.2675 23.0725 59.0396 22.6297C58.8118 22.1868 58.6929 21.6534 58.6731 21.0395H60.9317V21.0193ZM70.0158 14.0042H68.3417V15.7253H70.0356V21.8144C70.0456 22.2372 70.0951 22.6196 70.1644 22.9518C70.2437 23.2839 70.3725 23.5556 70.5805 23.7771C70.7786 23.9985 71.0659 24.1696 71.4225 24.2803C71.7792 24.391 72.2547 24.4514 72.849 24.4514C73.0967 24.4514 73.3345 24.4413 73.5722 24.4112C73.6966 24.3947 73.8269 24.3812 73.9599 24.3674L73.9611 24.3673L73.9619 24.3672C74.0718 24.3558 74.1836 24.3443 74.2954 24.3306V22.5693C74.1369 22.6096 73.9784 22.6297 73.8199 22.6398C73.6614 22.6498 73.5029 22.6498 73.3444 22.6498C73.0868 22.6498 72.8986 22.6196 72.75 22.5592C72.6014 22.4988 72.4924 22.4083 72.4231 22.2875C72.3537 22.1667 72.3042 22.0157 72.2844 21.8446C72.2646 21.6635 72.2547 21.4622 72.2547 21.2206V15.7051H74.2756V14.0042H72.2547V10.9042H70.0158V14.0042ZM75.8606 14.0042H77.9805V15.4032H78.0201C78.3371 14.7993 78.773 14.3766 79.3377 14.1149C79.9024 13.8532 80.5066 13.7224 81.1704 13.7224C81.9728 13.7224 82.6662 13.8633 83.2606 14.1551C83.855 14.437 84.3503 14.8295 84.7465 15.3327C85.1428 15.836 85.4301 16.4197 85.6282 17.084C85.8263 17.7483 85.9254 18.4629 85.9254 19.2177C85.9254 19.9122 85.8362 20.5865 85.6579 21.2307C85.4796 21.8849 85.2121 22.4586 84.8555 22.9618C84.4989 23.4651 84.0432 23.8576 83.4884 24.1595C82.9337 24.4615 82.2898 24.6124 81.5369 24.6124C81.21 24.6124 80.8831 24.5823 80.5562 24.5219C80.2293 24.4615 79.9123 24.3608 79.6151 24.23C79.3179 24.0991 79.0306 23.928 78.7829 23.7167C78.5254 23.5053 78.3173 23.2638 78.139 22.992H78.0994V28.1452H75.8606V14.0042ZM83.5083 17.8187C83.6271 18.2616 83.6866 18.7145 83.6866 19.1775C83.6866 19.6304 83.637 20.0732 83.5479 20.506C83.4488 20.9388 83.2804 21.3213 83.0526 21.6635C82.8247 21.9956 82.5374 22.2774 82.1808 22.4888C81.8242 22.7001 81.3982 22.8109 80.8831 22.8109C80.4274 22.8109 80.0212 22.7203 79.6745 22.529C79.3278 22.3479 79.0306 22.0963 78.7829 21.7742C78.5254 21.4521 78.3471 21.0696 78.2183 20.6268C78.0895 20.1839 78.0301 19.7008 78.0301 19.1775C78.0301 18.0703 78.2678 17.1846 78.7433 16.5204C79.2188 15.8561 79.9321 15.524 80.8732 15.524C81.3289 15.524 81.735 15.6347 82.0916 15.836C82.4384 16.0373 82.7356 16.309 82.9733 16.6512C83.2111 16.9934 83.3894 17.3759 83.5083 17.8187ZM87.6392 10.0688H89.878V12.2227H87.6392V10.0688ZM89.878 14.0042H87.6392V24.3306H89.878V14.0042ZM91.8791 10.0688H94.1179V24.3306H91.8791V10.0688ZM98.8135 24.1998C99.4475 24.4715 100.171 24.6124 100.983 24.6124C101.795 24.6124 102.518 24.4715 103.152 24.1998C103.786 23.928 104.331 23.5556 104.767 23.0725C105.203 22.5894 105.54 22.0157 105.768 21.3515C105.996 20.6872 106.114 19.9525 106.114 19.1573C106.114 18.3723 105.996 17.6476 105.768 16.9833C105.54 16.3191 105.203 15.7454 104.767 15.2623C104.321 14.7892 103.786 14.4068 103.152 14.135C102.518 13.8633 101.795 13.7224 100.983 13.7224C100.171 13.7224 99.4475 13.8633 98.8135 14.135C98.1795 14.4068 97.6347 14.7792 97.1988 15.2623C96.7629 15.7454 96.4261 16.3191 96.1982 16.9833C95.9704 17.6476 95.8515 18.3723 95.8515 19.1573C95.8515 19.9525 95.9704 20.6872 96.1982 21.3515C96.4261 22.0157 96.7629 22.5894 97.1988 23.0725C97.6446 23.5456 98.1795 23.928 98.8135 24.1998ZM100.983 22.8109C101.478 22.8109 101.914 22.7001 102.281 22.4888C102.647 22.2774 102.944 21.9956 103.182 21.6534C103.42 21.3112 103.588 20.9187 103.707 20.4859C103.816 20.0531 103.876 19.6103 103.876 19.1573C103.876 18.7145 103.816 18.2817 103.707 17.8389C103.598 17.396 103.42 17.0135 103.182 16.6713C102.944 16.3291 102.647 16.0574 102.281 15.846C101.914 15.6347 101.478 15.524 100.983 15.524C100.488 15.524 100.052 15.6347 99.6853 15.846C99.3187 16.0574 99.0216 16.3392 98.7838 16.6713C98.5461 17.0135 98.3776 17.396 98.2588 17.8389C98.1498 18.2817 98.0904 18.7145 98.0904 19.1573C98.0904 19.6103 98.1498 20.0531 98.2588 20.4859C98.3677 20.9187 98.5461 21.3112 98.7838 21.6534C99.0216 21.9956 99.3187 22.2774 99.6853 22.4888C100.052 22.7102 100.488 22.8109 100.983 22.8109ZM108.462 14.0042H106.768L106.788 14.0042V15.7253H108.482V21.8144C108.492 22.2372 108.542 22.6196 108.611 22.9518C108.69 23.2839 108.819 23.5556 109.027 23.7771C109.225 23.9985 109.512 24.1696 109.869 24.2803C110.226 24.391 110.701 24.4514 111.295 24.4514C111.543 24.4514 111.781 24.4413 112.019 24.4112C112.143 24.3947 112.273 24.3812 112.406 24.3674C112.517 24.356 112.629 24.3443 112.742 24.3306V22.5693C112.583 22.6096 112.425 22.6297 112.266 22.6398C112.108 22.6498 111.949 22.6498 111.791 22.6498C111.533 22.6498 111.345 22.6196 111.196 22.5592C111.048 22.4988 110.939 22.4083 110.87 22.2875C110.8 22.1667 110.751 22.0157 110.731 21.8446C110.711 21.6635 110.701 21.4622 110.701 21.2206V15.7051H112.722V14.0042H110.701V10.9042H108.462V14.0042Z" fill="#ffffff"></path>
        <path id="Path" d="M27.3759 10.0694H17.1129L13.9429 0.145508L10.763 10.0694L0.5 10.0593L8.81141 16.1988L5.63148 26.1126L13.9429 19.9832L22.2444 26.1126L19.0744 16.1988L27.3759 10.0694V10.0694Z" fill="#00B67A"></path>
        <path id="Path_2" d="M19.794 18.4432L19.0807 16.1987L13.9492 19.9831L19.794 18.4432Z" fill="#15172F"></path>
      </g>
    </svg>
  );

  const TextReviewCard = ({ review }) => (
    <div className="bg-[#1a2139] rounded-2xl border border-gray-800 p-8 flex flex-col h-full hover:border-gray-700 transition-colors">
      {review.isTrustpilot && (
        <div className="mb-6 h-8 flex items-center">
          <TrustpilotSVG />
        </div>
      )}

      {review.title && (
        <h3 className="font-bold text-white mb-4 text-base">
          {review.title}
        </h3>
      )}

      <blockquote className="text-gray-300 mb-8 flex-1 leading-relaxed text-base">
        {review.text}
      </blockquote>

      <div className="flex items-center gap-4 mt-auto">
        <img
          src={review.avatar}
          alt={review.author}
          width="50"
          height="50"
          loading="lazy"
          className="w-12 h-12 rounded-full object-cover flex-shrink-0"
        />
        <div>
          <p className="font-bold text-white text-sm">{review.author}</p>
          <p className="text-gray-400 text-xs mt-0.5">{review.role}</p>
        </div>
      </div>
    </div>
  );

  return (
    <section id="reviews" className="bento-reviews py-16 md:py-20 lg:py-24 2xl:py-32 bg-[#0f1623]">
      <div className="bento-reviews__scroll-container">
        <div className="container max-w-[1400px] mx-auto px-6 xl:px-8">
          <div className="bento-reviews__wrapper">
            <div className="bento-reviews__content flex flex-col lg:flex-row gap-12 lg:gap-20">
              
              {/* LEFT SIDE - STICKY TITLE */}
              <div className="bento-reviews__title-wrapper lg:flex-shrink-0 lg:max-w-[410px] lg:sticky lg:top-32">
                <div className="bento-reviews__title max-w-[650px] lg:max-w-[410px]">
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    Trusted by the best
                  </h2>
                  <p className="mb-8 text-gray-300 leading-relaxed">
                    Join the 2,500+ companies who trust us to grow their teams. We'll find the perfect developer to help your business thrive.
                  </p>
                </div>
                <a
                  href="/hiring"
                  className="base-btn base-btn-cta w-full md:w-fit base-btn-white inline-flex items-center justify-center bg-white text-[#0f1623] px-7 py-3 rounded-full font-bold hover:bg-gray-100 transition-all"
                >
                  Find a developer
                </a>
              </div>

              {/* RIGHT SIDE - SCROLLING BENTO GRID */}
              <div className="bento-reviews__grid-wrapper flex-1">
                <div className="bento-reviews__grid grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div className="bento-reviews__column flex flex-col gap-6">
                    {scrollingReviews.slice(0, 2).map((review) => (
                      <div key={review.id}>
                        <TextReviewCard review={review} />
                      </div>
                    ))}
                  </div>

                  {/* Right Column */}
                  <div className="bento-reviews__column flex flex-col gap-6">
                    {scrollingReviews.slice(2, 4).map((review) => (
                      <div key={review.id}>
                        <TextReviewCard review={review} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* STICKY REVIEWS GRID - BELOW */}
          <div className="bento-reviews__grid bento-reviews__grid--static mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="bento-reviews__column flex flex-col gap-6">
              {stickyReviews.slice(0, 2).map((review) => (
                <TextReviewCard key={review.id} review={review} />
              ))}
            </div>

            {/* Right Column */}
            <div className="bento-reviews__column flex flex-col gap-6">
              {stickyReviews.slice(2, 4).map((review) => (
                <TextReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Review;
