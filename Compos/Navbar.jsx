'use client'

import CardNav from "@/othercomponents/CardNav";

export default function Navbar(){
  const items = [
    {
      label: "About", 
      bgColor: "#F59E0B",
      textColor: "#1D2955",
      links: [
        { label: "Featured", ariaLabel: "Featured Projects" },
        { label: "Case Studies", ariaLabel: "Project Case Studies" }
      ]
    },
    {
      label: "Ventures",
      bgColor: "#FBBF24", 
      textColor: "#1D2955",
      links: [
        { label: "Email", ariaLabel: "Email us" },
        { label: "Twitter", ariaLabel: "Twitter" },
        { label: "LinkedIn", ariaLabel: "LinkedIn" }
      ]
    },
    {
      label: "Contact",
      bgColor: "#FCD34D", 
      textColor: "#1D2955",
      links: [
        { label: "Email", ariaLabel: "Email us" },
        { label: "Twitter", ariaLabel: "Twitter" },
        { label: "LinkedIn", ariaLabel: "LinkedIn" }
      ]
    }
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