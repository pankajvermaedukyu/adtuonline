export interface NavLinkItem {
  label: string;
  href: string;
  children?: NavLinkItem[];
}

export const statutoryLinks: NavLinkItem[] = [
  { label: "CIQA at AdtU", href: "/ciqa" },
  { label: "Mandatory Disclosure", href: "/mandatory-disclosures" },
  { label: "Strategy Plan", href: "/about/strategy-plan" },
];

export const mainNavigation: NavLinkItem[] = [
  {
    label: "About Us",
    href: "/about/cdoe",
    children: [
      { label: "AdtU CDOE", href: "/about/cdoe" },
      { label: "Vision & Mission", href: "/about/vision-mission" },
      { label: "Core Values", href: "/about/core-values" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Our Team", href: "/about/our-team" },
      { label: "Strategy Plan for Online Delivery", href: "/about/strategy-plan" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
  {
    label: "Programmes",
    href: "/#programmes",
    children: [
      { label: "Online BBA (Bachelor)", href: "/programmes/bba" },
      { label: "Online BCA (Bachelor)", href: "/programmes/bca" },
      { label: "Online MBA (Master)", href: "/programmes/mba" },
      { label: "Online MCA (Master)", href: "/programmes/mca" },
    ],
  },
  {
    label: "Admission",
    href: "/admissions/how-to-apply",
    children: [
      { label: "How to Apply", href: "/admissions/how-to-apply" },
      { label: "Admission Guidelines", href: "/admissions/guidelines" },
      { label: "Evaluation System", href: "/admissions/evaluation-system" },
    ],
  },
  { label: "FAQs", href: "/faq" },
  { label: "Contact Us", href: "/contact-us" },
];
