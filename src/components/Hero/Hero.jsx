import { useState, useRef } from "react";
import { Icon } from "@iconify/react";

const developers = [
  { name: "Cristian S.", role: "Senior BI Developer", flag: "🇷🇴", skills: ["Microsoft Power BI", "SQL"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/lMBKOwxivllpTpV52BPmUsuRwgyLdkmMg1JrgDmS.jpg" },
  { name: "Oguz K.", role: "Data Scientist", flag: "🇹🇷", skills: ["Data Science", "Python"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/fbIPboG4AJ8pK2GY8jQpq8TC9YDYg9A8QRexl5wq.jpg" },
  { name: "Yalın E.", role: "Fullstack Developer", flag: "🇹🇷", skills: ["JavaScript", "Java"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/oorneDqxW4NAnI5MXryrdjoQvBcJEjT3Lr9LqSI8.jpg" },
  { name: "Drazen P.", role: "Backend Developer", flag: "🇭🇷", skills: ["SharePoint", "ASP.NET"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/2v4wcMb98qKlGTAsABDnS59YTHxOSV1Iry9wWrYt.jpg" },
  { name: "Redon T.", role: "Data Engineer", flag: "🇦🇱", skills: ["Python", "Apache Airflow"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/UdBUeE0EGWwgi2UYseSixQT2y41vDl5AyTikVMMD.jpg" },
  { name: "Adrianna J.", role: "Machine Learning Engineer", flag: "🇮🇪", skills: ["FastAPI", "Linux"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/qKnOaN2Ic1s2IcyG1df8TWdBRT2Xsogpbl83T08x.jpg" },
  { name: "Juan R.", role: "DevOps Expert", flag: "🇩🇪", skills: ["Azure", "Security"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/Im3oADFct7Y6Uy1GqmSgHEgPoxMOzK1N04J1rEod.jpg" },
  { name: "Alper Y.", role: "SAP ABAP Developer", flag: "🇹🇷", skills: ["SAP ABAP", "REST API"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/tUy4GJ89WPevfkJzWwbCrOezrDOq4PNhlDEESOtg.jpg" },
  { name: "Marley B.", role: "Data Engineer", flag: "🇵🇹", skills: ["Apache Kafka", "Apache Spark"], img: "https://res.cloudinary.com/proxify-io/image/upload/f_auto,dpr_auto,c_fill,q_auto:best,g_face,w_444,h_630/v1/cms/images/members/kPQACDs3wj5QIyHcJQufpWk2rYgvqghJrRx2iEOo.jpg" },
];

const stats = [
  { icon: "hugeicons:checkmark-circle-02", text: "1,000+ tech competencies, only 1% of applicants accepted" },
  { icon: "hugeicons:checkmark-circle-02", text: "6,000+ vetted developers in our network" },
  { icon: "hugeicons:lightning-02", text: "2 days average to present great-fit candidates" },
  { icon: "hugeicons:checkmark-circle-01", text: "Transition to your payroll when ready. No lock-in." },
];

const GradientIcon = ({ icon }) => (
  <span className="shrink-0 mt-0.5 inline-flex">
    <Icon icon={icon} width={22} height={22} style={{ color: "#472ce8" }} />
  </span>
);

const ISOLogo = () => (
  <svg width="49" height="40" viewBox="0 0 49 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8.1919 9.13685C9.35719 7.41615 10.7902 5.89085 12.433 4.62415C13.0972 5.11526 13.8033 5.56073 14.5456 5.95775C13.3019 7.34402 12.1877 8.87985 12.0031 9.13685H12.7493C13.1972 8.53319 14.1237 7.31885 15.1006 6.24223C16.1684 6.76715 17.3032 7.19647 18.4872 7.52348C18.172 8.19214 17.9338 8.77684 17.794 9.13685H18.4423C18.5912 8.7661 18.8095 8.24901 19.0819 7.67765C20.5923 8.04669 22.175 8.25353 23.7941 8.28502V9.13695H24.3959V8.28793C26.0032 8.2762 27.5771 8.09303 29.0823 7.74887C29.3389 8.29164 29.5454 8.78165 29.6881 9.13685H30.3364C30.202 8.79108 29.9771 8.23838 29.6801 7.60252C30.8853 7.28895 32.0418 6.87087 33.1309 6.35417C34.0704 7.4022 34.9487 8.55415 35.3812 9.13685H36.1273C35.9484 8.88778 34.8919 7.43099 33.6913 6.07692C34.5167 5.65031 35.2993 5.16491 36.0309 4.62415C37.6736 5.89085 39.1067 7.41615 40.2719 9.13685H40.9959C37.4361 3.64282 31.2516 0 24.2318 0C17.212 0 11.0275 3.64282 7.46777 9.13685H8.1919Z" fill="currentColor"/>
    <path d="M11.2932 15.3589V11.084H0.135742V15.3589H2.69553V24.503H0.135742V28.7779H11.2932V24.503H8.73343V15.3589H11.2932Z" fill="currentColor"/>
    <path d="M23.6072 17.8731C22.9176 17.6725 19.3691 16.6568 18.7547 16.4562C18.1403 16.2556 17.6388 15.9672 17.6388 15.6036C17.6388 15.24 18.203 14.8513 19.3441 14.8513C22.9426 14.8513 24.6714 17.0706 24.6714 17.0706C24.6714 17.0706 24.8662 17.3301 24.9315 17.4232H28.4034V11.3682H24.6762V12.4698C24.3915 12.2732 22.2898 10.9016 19.0306 10.9016C14.7298 10.9016 12.335 13.1335 12.335 16.4688C12.335 19.804 15.3568 21.1833 16.1969 21.5344C17.0369 21.8854 20.3221 22.8133 21.7264 23.2522C23.1307 23.691 23.6448 24.0045 23.6448 24.2302C23.6448 24.4559 23.0304 25.0452 21.275 25.0452C18.2173 25.0452 16.6426 23.242 16.3663 22.8929V22.8901C16.2784 22.7724 16.1753 22.6331 16.1403 22.5806C16.0998 22.5199 16.0058 22.3852 15.9406 22.2921H12.4687V28.7581H16.3663V27.4079C16.8198 27.7097 19.1412 29.1579 21.927 29.1579C25.0366 29.1579 28.9988 27.8037 28.9988 23.5782C28.9988 19.3526 24.2968 18.0737 23.6072 17.8731Z" fill="currentColor"/>
    <path d="M38.8923 10.8423C33.7085 10.8423 29.457 13.4341 29.457 20.0501C29.457 26.6662 34.0723 29.1444 38.915 29.1444C43.7576 29.1444 48.3275 26.6889 48.3275 20.1185C48.3275 13.548 43.7578 10.8423 38.8923 10.8423ZM38.9378 24.7337C37.1644 24.7337 36.0276 24.3244 36.0276 20.0275C36.0276 15.7304 36.8689 15.2757 39.0059 15.2757C40.3018 15.2757 41.8707 15.3666 41.8707 19.8911C41.8707 24.4155 40.7113 24.7337 38.9378 24.7337Z" fill="currentColor"/>
    <path d="M40.2724 30.8631C39.1319 32.5476 37.7346 34.0446 36.1354 35.2953C35.3737 34.7225 34.5562 34.2105 33.6917 33.7634C34.7332 32.5885 35.6663 31.3365 36.0118 30.8632H35.2623C34.8003 31.4801 33.9915 32.5267 33.1312 33.4863C32.0421 32.9694 30.8857 32.551 29.6803 32.2376C29.9352 31.6918 30.1365 31.2081 30.2735 30.8632H29.6233C29.4855 31.1995 29.3022 31.6261 29.0821 32.0918C27.5778 31.7482 26.0041 31.5651 24.3955 31.5535V30.8632H23.7937V31.5562C22.1733 31.5876 20.5907 31.7942 19.0812 32.1627C18.846 31.6695 18.6511 31.2164 18.5064 30.8632H17.8561C17.9996 31.2247 18.2139 31.7387 18.4863 32.3167C17.302 32.6438 16.1668 33.0725 15.0991 33.5978C14.2019 32.6088 13.3476 31.5041 12.8674 30.8631H12.1179C12.4748 31.3521 13.4605 32.6744 14.5451 33.8831C13.764 34.3014 13.0223 34.7728 12.3276 35.2952C10.7283 34.0445 9.33101 32.5475 8.1906 30.863H7.46777C11.0276 36.3571 17.2119 39.9999 24.2316 39.9999C31.2512 39.9999 37.4356 36.3572 40.9955 30.863L40.2724 30.8631Z" fill="currentColor"/>
  </svg>
);

const TrustpilotLogo = () => (
  <svg viewBox="0 0 126 31" xmlns="http://www.w3.org/2000/svg" className="h-5 w-auto">
    <path d="M33.074774 11.07005H45.81806v2.364196h-5.010656v13.290316h-2.755306V13.434246h-4.988435V11.07005h.01111zm12.198892 4.319629h2.355341v2.187433h.04444c.077771-.309334.222203-.60762.433295-.894859.211092-.287239.466624-.56343.766597-.79543.299972-.243048.633276-.430858.999909-.585525.366633-.14362.744377-.220953 1.12212-.220953.288863 0 .499955.011047.611056.022095.1111.011048.222202.033143.344413.04419v2.408387c-.177762-.033143-.355523-.055238-.544395-.077333-.188872-.022096-.366633-.033143-.544395-.033143-.422184 0-.822148.08838-1.199891.254096-.377744.165714-.699936.41981-.977689.740192-.277753.331429-.499955.729144-.666606 1.21524-.166652.486097-.244422 1.03848-.244422 1.668195v5.39125h-2.510883V15.38968h.01111zm18.220567 11.334883H61.02779v-1.579813h-.04444c-.311083.574477-.766597 1.02743-1.377653 1.369908-.611055.342477-1.233221.51924-1.866497.51924-1.499864 0-2.588654-.364573-3.25526-1.104765-.666606-.740193-.999909-1.856005-.999909-3.347437V15.38968h2.510883v6.948968c0 .994288.188872 1.701337.577725 2.1101.377744.408763.922139.618668 1.610965.618668.533285 0 .96658-.077333 1.322102-.243048.355524-.165714.644386-.37562.855478-.65181.222202-.265144.377744-.596574.477735-.972194.09999-.37562.144431-.784382.144431-1.226288v-6.573349h2.510883v11.323836zm4.27739-3.634675c.07777.729144.355522 1.237336.833257 1.535623.488844.287238 1.06657.441905 1.744286.441905.233312 0 .499954-.022095.799927-.055238.299973-.033143.588836-.110476.844368-.209905.266642-.099429.477734-.254096.655496-.452954.166652-.198857.244422-.452953.233312-.773335-.01111-.320381-.133321-.585525-.355523-.784382-.222202-.209906-.499955-.364573-.844368-.497144-.344413-.121525-.733267-.232-1.17767-.320382-.444405-.088381-.888809-.18781-1.344323-.287239-.466624-.099429-.922138-.232-1.355432-.37562-.433294-.14362-.822148-.342477-1.166561-.596573-.344413-.243048-.622166-.56343-.822148-.950097-.211092-.386668-.311083-.861716-.311083-1.436194 0-.618668.155542-1.12686.455515-1.54667.299972-.41981.688826-.75124 1.14434-1.005336.466624-.254095.97769-.430858 1.544304-.541334.566615-.099429 1.11101-.154667 1.622075-.154667.588836 0 1.15545.066286 1.688736.18781.533285.121524 1.02213.320381 1.455423.60762.433294.276191.788817.640764 1.07768 1.08267.288863.441905.466624.98324.544395 1.612955h-2.621984c-.122211-.596572-.388854-1.005335-.822148-1.204193-.433294-.209905-.933248-.309334-1.488753-.309334-.177762 0-.388854.011048-.633276.04419-.244422.033144-.466624.088382-.688826.165715-.211092.077334-.388854.198858-.544395.353525-.144432.154667-.222203.353525-.222203.60762 0 .309335.111101.552383.322193.740193.211092.18781.488845.342477.833258.475048.344413.121524.733267.232 1.177671.320382.444404.088381.899918.18781 1.366542.287239.455515.099429.899919.232 1.344323.37562.444404.14362.833257.342477 1.17767.596573.344414.254095.622166.56343.833258.93905.211092.37562.322193.850668.322193 1.40305 0 .673906-.155541 1.237336-.466624 1.712385-.311083.464001-.711047.850669-1.199891 1.137907-.488845.28724-1.04435.508192-1.644295.640764-.599946.132572-1.199891.198857-1.788727.198857-.722156 0-1.388762-.077333-1.999818-.243048-.611056-.165714-1.14434-.408763-1.588745-.729144-.444404-.33143-.799927-.740192-1.05546-1.226289-.255532-.486096-.388853-1.071621-.411073-1.745528h2.533103v-.022095zm8.288135-7.700208h1.899828v-3.402675h2.510883v3.402675h2.26646v1.867052h-2.26646v6.054109c0 .265143.01111.486096.03333.684954.02222.18781.07777.353524.155542.486096.07777.132572.199981.232.366633.298287.166651.066285.377743.099428.666606.099428.177762 0 .355523 0 .533285-.011047.177762-.011048.355523-.033143.533285-.077334v1.933338c-.277753.033143-.555505.055238-.811038.088381-.266642.033143-.533285.04419-.811037.04419-.666606 0-1.199891-.066285-1.599855-.18781-.399963-.121523-.722156-.309333-.944358-.552381-.233313-.243049-.377744-.541335-.466625-.905907-.07777-.364573-.13332-.784383-.144431-1.248384v-6.683825h-1.899827v-1.889147h-.02222zm8.454788 0h2.377562V16.9253h.04444c.355523-.662858.844368-1.12686 1.477644-1.414098.633276-.287239 1.310992-.430858 2.055369-.430858.899918 0 1.677625.154667 2.344231.475048.666606.309335 1.222111.740193 1.666515 1.292575.444405.552382.766597 1.193145.9888 1.92229.222202.729145.333303 1.513527.333303 2.3421 0 .762288-.099991 1.50248-.299973 2.20953-.199982.718096-.499955 1.347812-.899918 1.900194-.399964.552383-.911029.98324-1.533194 1.31467-.622166.33143-1.344323.497144-2.18869.497144-.366634 0-.733267-.033143-1.0999-.099429-.366634-.066286-.722157-.176762-1.05546-.320381-.333303-.14362-.655496-.33143-.933249-.56343-.288863-.232-.522175-.497144-.722157-.79543h-.04444v5.656393h-2.510883V15.38968zm8.77698 5.67849c0-.508193-.06666-1.005337-.199981-1.491433-.133321-.486096-.333303-.905907-.599946-1.281527-.266642-.37562-.599945-.673906-.988799-.894859-.399963-.220953-.855478-.342477-1.366542-.342477-1.05546 0-1.855387.364572-2.388672 1.093717-.533285.729144-.799928 1.701337-.799928 2.916578 0 .574478.066661 1.104764.211092 1.59086.144432.486097.344414.905908.633276 1.259432.277753.353525.611056.629716.99991.828574.388853.209905.844367.309334 1.355432.309334.577725 0 1.05546-.121524 1.455423-.353525.399964-.232.722157-.541335.97769-.905907.255531-.37562.444403-.79543.555504-1.270479.099991-.475049.155542-.961145.155542-1.458289zm4.432931-9.99812h2.510883v2.364197h-2.510883V11.07005zm0 4.31963h2.510883v11.334883h-2.510883V15.389679zm4.755124-4.31963h2.510883v15.654513h-2.510883V11.07005zm10.210184 15.963847c-.911029 0-1.722066-.154667-2.433113-.452953-.711046-.298287-1.310992-.718097-1.810946-1.237337-.488845-.530287-.866588-1.160002-1.12212-1.889147-.255533-.729144-.388854-1.535622-.388854-2.408386 0-.861716.133321-1.657147.388853-2.386291.255533-.729145.633276-1.35886 1.12212-1.889148.488845-.530287 1.0999-.93905 1.810947-1.237336.711047-.298286 1.522084-.452953 2.433113-.452953.911028 0 1.722066.154667 2.433112.452953.711047.298287 1.310992.718097 1.810947 1.237336.488844.530287.866588 1.160003 1.12212 1.889148.255532.729144.388854 1.524575.388854 2.38629 0 .872765-.133322 1.679243-.388854 2.408387-.255532.729145-.633276 1.35886-1.12212 1.889147-.488845.530287-1.0999.93905-1.810947 1.237337-.711046.298286-1.522084.452953-2.433112.452953zm0-1.977528c.555505 0 1.04435-.121524 1.455423-.353525.411074-.232.744377-.541335 1.01102-.916954.266642-.37562.455513-.806478.588835-1.281527.12221-.475049.188872-.961145.188872-1.45829 0-.486096-.066661-.961144-.188872-1.44724-.122211-.486097-.322193-.905907-.588836-1.281527-.266642-.37562-.599945-.673907-1.011019-.905907-.411074-.232-.899918-.353525-1.455423-.353525-.555505 0-1.04435.121524-1.455424.353525-.411073.232-.744376.541334-1.011019.905907-.266642.37562-.455514.79543-.588835 1.281526-.122211.486097-.188872.961145-.188872 1.447242 0 .497144.06666.98324.188872 1.458289.12221.475049.322193.905907.588835 1.281527.266643.37562.599946.684954 1.01102.916954.411073.243048.899918.353525 1.455423.353525zm6.4883-9.66669h1.899827v-3.402674h2.510883v3.402675h2.26646v1.867052h-2.26646v6.054109c0 .265143.01111.486096.03333.684954.02222.18781.07777.353524.155541.486096.077771.132572.199982.232.366634.298287.166651.066285.377743.099428.666606.099428.177762 0 .355523 0 .533285-.011047.177762-.011048.355523-.033143.533285-.077334v1.933338c-.277753.033143-.555505.055238-.811038.088381-.266642.033143-.533285.04419-.811037.04419-.666606 0-1.199891-.066285-1.599855-.18781-.399963-.121523-.722156-.309333-.944358-.552381-.233313-.243049-.377744-.541335-.466625-.905907-.07777-.364573-.133321-.784383-.144431-1.248384v-6.683825h-1.899827v-1.889147h-.02222z" fill="white"/>
    <path fill="#00B67A" d="M30.141707 11.07005H18.63164L15.076408.177071l-3.566342 10.892977L0 11.059002l9.321376 6.739063-3.566343 10.88193 9.321375-6.728016 9.310266 6.728016-3.555233-10.88193 9.310266-6.728016z"/>
    <path fill="#005128" d="M21.631369 20.26169l-.799928-2.463625-5.755033 4.153914z"/>
  </svg>
);

const Hero = () => {
  const sliderRef = useRef(null);
  const [scrollPos, setScrollPos] = useState(0);
  const cardWidth = 296 + 32;
  const totalScrollWidth = developers.length * cardWidth;

  const slide = (dir) => {
    const container = sliderRef.current;
    if (!container) return;
    const newPos =
      dir === "next"
        ? Math.min(scrollPos + cardWidth, totalScrollWidth - container.offsetWidth)
        : Math.max(scrollPos - cardWidth, 0);
    container.scrollTo({ left: newPos, behavior: "smooth" });
    setScrollPos(newPos);
  };

  const handleScroll = () => {
    if (sliderRef.current) setScrollPos(sliderRef.current.scrollLeft);
  };

  const maxScroll = totalScrollWidth - (sliderRef.current?.offsetWidth || 800);
  const progressPercent = maxScroll > 0 ? Math.min((scrollPos / maxScroll) * 100, 100) : 2;

  return (
    <section className="relative overflow-hidden bg-[#0f1623] text-white pt-28 md:pt-36 lg:pt-40 pb-12 md:pb-20 xl:pb-24">

      <svg width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <linearGradient id="iconGrad" x1="0%" y1="0%" x2="100%" y2="100%" gradientTransform="rotate(140)">
            <stop offset="10%" stopColor="#472ce8" />
            <stop offset="90%" stopColor="#39d87d" />
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(71,44,232,0.2) 0%, transparent 70%)" }}
      />

      <div className="max-w-[1280px] mx-auto px-6 xl:px-8 relative z-10">
        <div className="flex flex-col items-start md:items-center">

          <p className="text-[#a78bfa] text-xs font-semibold uppercase tracking-[2px] mb-4 text-left md:text-center">
            Europe's largest vetted tech talent network
          </p>

          <h1 className="text-4xl md:text-[44px] lg:text-[52px] font-bold leading-[1.05] max-w-[1000px] mb-4 text-left md:text-center mx-auto">
            Build long-term remote tech teams,
            <span className="hidden md:block">with full flexibility</span>
            <span className="md:hidden">with full flexibility</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-[700px] mb-10 leading-relaxed text-left md:text-center">
            Hire serious remote tech talent that integrates into your team and stays for the long
            run, while giving you the freedom to adapt as fast as your needs change
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8 w-full sm:w-auto">
            <a href="/hiring" className="px-8 py-3.5 rounded-full bg-white text-[#0f1623] font-semibold text-sm text-center min-w-[180px] hover:bg-gray-100 transition-colors">
              Find a developer
            </a>
            <a href="/expert-form" className="px-8 py-3.5 rounded-full border border-white text-white font-semibold text-sm text-center min-w-[180px] hover:bg-white/10 transition-colors">
              Talk to an expert
            </a>
          </div>

          {/* Trustpilot + ISO */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-12">
            {/* Trustpilot — real SVG logo */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Excellent 4.4 out of 5</span>
              <TrustpilotLogo />
            </div>

            {/* ISO */}
            <div className="flex items-center gap-2 text-white">
              <ISOLogo />
              <div className="text-left">
                <p className="text-xs font-medium leading-tight">ISO 27001</p>
                <p className="text-xs leading-tight text-gray-300">Certified</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Developer Cards Slider */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 xl:px-8">
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex gap-6 xl:gap-8 overflow-x-auto pb-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {developers.map((dev, idx) => (
            <div key={idx} className="relative h-[380px] w-[264px] lg:h-[420px] lg:w-[296px] shrink-0 overflow-hidden rounded-2xl cursor-pointer">
              <img src={dev.img} alt={dev.name} className="w-full h-full object-cover rounded-2xl" loading={idx < 3 ? "eager" : "lazy"} />
              <div className="absolute bottom-0 left-0 w-full h-full rounded-b-2xl"
                style={{ background: "linear-gradient(180deg, rgba(21,23,47,0) 0%, rgba(21,23,47,0.85) 60%)" }} />
              <div className="absolute bottom-0 left-0 w-full px-4 pb-6 text-white z-10">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <p className="text-lg font-semibold">{dev.name}</p>
                  <span className="text-base">{dev.flag}</span>
                </div>
                <p className="text-sm font-light mb-3">{dev.role}</p>
                <div className="flex flex-wrap gap-2">
                  {dev.skills.map((skill) => (
                    <span key={skill} className="rounded-2xl bg-[#1f2937] px-3 py-1 text-xs font-medium">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-8">
          <div className="flex-1 h-1 bg-[#1e3a5f] rounded-full overflow-hidden">
            <div className="h-full bg-[#3b6fd4] rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }} />
          </div>
          <div className="flex gap-4">
            <button onClick={() => slide("prev")} className="w-10 h-10 rounded-full border-2 border-[#3b6fd4] text-white flex items-center justify-center hover:bg-[#3b6fd4] transition-colors" aria-label="Previous slide">
              <Icon icon="mdi:chevron-left" width={24} height={24} />
            </button>
            <button onClick={() => slide("next")} className="w-10 h-10 rounded-full border-2 border-[#3b6fd4] text-white flex items-center justify-center hover:bg-[#3b6fd4] transition-colors" aria-label="Next slide">
              <Icon icon="mdi:chevron-right" width={24} height={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom stats */}
      <div className="max-w-[1280px] mx-auto px-6 xl:px-8 mt-10 relative z-10">
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 xl:grid-cols-[296px_1fr_1fr_1fr]">
          {stats.map((stat, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <GradientIcon icon={stat.icon} />
              <p className="text-sm text-gray-300 leading-relaxed">{stat.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export { ISOLogo };
export default Hero;