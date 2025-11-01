'use client'

import CardNav from "@/othercomponents/CardNav";

export default function Navbar(){
const items = [
  {
    label: "About",
    bgColor: "#F59E0B",
    textColor: "#1D2955",
    links: [
      { label: "2010", target: "about" },
      { label: "2015", target: "about" },
      { label: "2020", target: "about" },
    ],
  },
  {
    label: "Ventures",
    bgColor: "#FBBF24",
    textColor: "#1D2955",
    links: [
      { label: "Kaju Basket", target: "ventures" },
      { label: "Nutberry", target: "ventures" },
      { label: "Aptech", target: "ventures" },
    ],
  },
  {
    label: "Contact",
    bgColor: "#FCD34D",
    textColor: "#1D2955",
    links: [
      { label: "Whatsapp", target: "contact" },
      { label: "Instagram", target: "contact" },
      { label: "LinkedIn", target: "contact" },
    ],
  },
];


  return (
    <CardNav
      logoAlt="Company Logo"
      items={items}
      baseColor="#ffffff20"
      menuColor="#1D2955"
      buttonBgColor="#111"
      buttonTextColor="#fff"
      ease="power3.out"
    />
  );
};