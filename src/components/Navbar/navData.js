export const navData = [
  {
    id: "why-proxify",
    label: "Why Proxify",
    dropdown: true,
    columns: [
      {
        title: "COMPANY",
        icon: "building",
        items: [
          { label: "Why Proxify", href: "/why-proxify", bold: true },
          { label: "Speed", href: "/why-proxify#speed", indent: true },
          { label: "Quality", href: "/why-proxify#quality", indent: true },
          { label: "Transparency", href: "/why-proxify#transparency", indent: true },
          { label: "Flexibility", href: "/why-proxify#flexibility", indent: true },
          { label: "Cost-effectiveness", href: "/why-proxify#cost_effectiveness", indent: true },
          { label: "Customer stories", href: "/articles/customer-stories", bold: true },
          { label: "About us", href: "/company", bold: true },
        ],
      },
      {
        title: "OUR PROCESS",
        icon: "target",
        items: [
          { label: "Vetting", href: "/vetting", bold: true },
          { label: "Matching", href: "/matching", bold: true },
        ],
      },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    dropdown: true,
    columns: [
      {
        title: "CAPABILITY",
        icon: "globe",
        items: [
          { label: "Software product engineering", href: "/solutions/capability/software-product-engineering", bold: true },
          { label: "Data and artificial Intelligence", href: "/solutions/capability/data-and-artificial-intelligence", bold: true },
          { label: "Cloud and infrastructure", href: "/solutions/capability/cloud-and-infrastructure", bold: true },
          { label: "Quality assurance", href: "/solutions/capability/quality-assurance", bold: true },
          { label: "Design", href: "/solutions/capability/design", bold: true },
        ],
      },
      {
        title: "POPULAR SKILLS",
        icon: "code",
        items: [
          { label: "Microsoft Power BI", href: "/hire-msbi-developers", bold: true },
          { label: "Python", href: "/hire-python-developers", bold: true },
          { label: "React.js", href: "/hire-react-developers", bold: true },
          { label: "Flutter", href: "/hire-flutter-developers", bold: true },
          { label: "Node.js", href: "/hire-node-developers", bold: true },
          { label: "Vue.js", href: "/hire-vue-developers", bold: true },
          { label: "React Native", href: "/hire-react-native-developers", bold: true },
          { label: "View all skills (500+)", href: "/skills", bold: true },
        ],
      },
      {
        title: "ENTERPRISE SKILLS",
        icon: "diamond",
        items: [
          { label: "Java", href: "/hire-java-developers", bold: true },
          { label: "C#", href: "/hire-c-sharp-developers", bold: true },
          { label: "SAP", href: "/hire-sap-developers", bold: true },
          { label: "Salesforce", href: "/hire-salesforce-developers", bold: true },
          { label: "AWS", href: "/hire-aws-amazon-developers", bold: true },
          { label: "Azure", href: "/hire-azure-developers", bold: true },
          { label: "Oracle (PL/SQL)", href: "/hire-pl-sql-developers", bold: true },
        ],
      },
    ],
  },
  {
    id: "pricing",
    label: "Pricing",
    href: "/pricing",
    dropdown: false,
  },
  {
    id: "enterprise",
    label: "Enterprise",
    href: "/enterprise",
    dropdown: false,
  },
  {
    id: "resources",
    label: "Resources",
    dropdown: true,
    single: true,
    columns: [
      {
        items: [
          { label: "Blog", href: "/articles", bold: true },
          { label: "Events", href: "https://luma.com/proxify.io?k=c", bold: true, external: true },
          { label: "Builders podcast", href: "/builders", bold: true },
          { label: "Customer stories", href: "/articles/customer-stories", bold: true },
          { label: "Hiring guides", href: "/hiring-guides", bold: true },
          { label: "Knowledge base", href: "/knowledge-base", bold: true },
          { label: "FAQs", href: "/faq", bold: true },
        ],
      },
    ],
  },
];

export const languages = [
  { code: "en", label: "English", flag: "🇬🇧", href: "/" },
  { code: "sv", label: "Svenska", flag: "🇸🇪", href: "/sv" },
  { code: "da", label: "Dansk", flag: "🇩🇰", href: "/da" },
  { code: "nl", label: "Dutch", flag: "🇳🇱", href: "/nl" },
  { code: "de", label: "Deutsch", flag: "🇩🇪", href: "/de" },
  { code: "fr", label: "Français", flag: "🇫🇷", href: "/fr" },
  { code: "no", label: "Norsk", flag: "🇳🇴", href: "/no" },
  { code: "fi", label: "Suomi", flag: "🇫🇮", href: "/fi" },
];