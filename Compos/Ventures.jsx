'use client'

import ScrollFloat from '@/othercomponents/ScrollFloat';
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react'

const ventures = [
  {
    name: "Aptech Computer Education",
    industry: "Education & Technology",
    description: "Empowering students with industry-ready IT and software training programs.",
    img: "/ventures/ap.png",
    color: "bg-blue-500",
    website: "https://www.aptechlearning.com/",
  },
  {
    name: "Nutberry Food Processors Ltd.",
    industry: "Food Processing",
    description: "Delivering premium dry fruits and healthy snacks with a focus on quality and taste.",
    img: "/ventures/nb.png",
    color: "bg-yellow-500",
    website: "https://www.nutberryfood.com/",
  },
  {
    name: "Kaju Basket",
    industry: "E-commerce",
    description: "An online marketplace offering the finest range of cashews and dry fruits.",
    img: "/ventures/kb.png",
    color: "bg-orange-500",
    website: "https://www.kajubasket.com/",
  },
  {
    name: "Sunshine Coropack",
    industry: "Packaging & Manufacturing",
    description: "Leading manufacturer of corrugated boxes and sustainable packaging solutions.",
    img: "/ventures/sc.png",
    color: "bg-emerald-500",
    website: "https://www.sunshinecoropack.com/",
  },
  {
    name: "Soyafab Private Limited",
    industry: "Textiles & Manufacturing",
    description: "Innovating in eco-friendly textile production with a focus on sustainability.",
    img: "/ventures/sf.png",
    color: "bg-green-500",
    website: "https://www.soyafab.com/",
  },
  {
    name: "Unbox - Coropack Solutions",
    industry: "Packaging & Manufacturing",
    description: "Crafting custom corrugated packaging with precision, care, and creativity.",
    img: "/ventures/uc.png",
    color: "bg-purple-500",
    website: "https://www.unboxcoropack.com/",
  },
  {
    name: "Wincorp Exim Pvt. Ltd.",
    industry: "Import & Export",
    description: "Connecting global markets through reliable trading and supply chain excellence.",
    img: "/ventures/we.png",
    color: "bg-amber-500",
    website: "https://www.wincorpexim.com/",
  },
  {
    name: "Rafale Academy",
    industry: "Education & Technology",
    description: "Preparing future leaders through skill-based learning and modern education methods.",
    img: "/ventures/ra.png",
    color: "bg-pink-500",
    website: "https://www.rafaleacademy.com/",
  },
  {
    name: "Wincid Technologies",
    industry: "Education & Technology",
    description: "Providing cutting-edge software and digital solutions for modern businesses.",
    img: "/ventures/wc.png",
    color: "bg-cyan-500",
    website: "https://www.wincidtech.com/",
  },
];

export default function Ventures() {
  const [filter, setFilter] = useState("All");
  const industries = ["All", ...new Set(ventures.map(v => v.industry))];

  const filteredVentures =
    filter === "All"
      ? ventures
      : ventures.filter(v => v.industry === filter);

  return (
    <section id='ventures' className="relative min-h-screen py-10 pb-20 bg-gradient-to-br from-[#1D2955] to-[#071133] text-white overflow-hidden px-6">
      <div className="max-w-6xl mx-auto text-center mb-10 sm:mb-16">
        <ScrollFloat
          animationDuration={1}
          ease='back.inOut(2)'
          scrollStart='center bottom+=50%'
          scrollEnd='bottom bottom-=40%'
          stagger={0.03}
          textClassName='text-4xl md:text-6xl text-white'
        >
            Our Ventures
        </ScrollFloat>
        <p className="text-gold-500 max-w-2xl mx-auto">
          A diverse group of businesses driven by innovation, sustainability, and excellence across multiple industries.
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-10 max-sm:hidden">
        {industries.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-full text-sm cursor-pointer font-medium transition-all ${filter === cat
              ? 'bg-white text-[#1D2955]'
              : 'bg-white/20 hover:bg-white/40'
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Ventures Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8  max-sm:px-10 max-w-7xl mx-auto"
      >
        <AnimatePresence>
          {filteredVentures.map((venture, i) => (
            <motion.div
              key={venture.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-xl p-5 pb-8 flex flex-col justify-between shadow-lg hover:shadow-2xl transition-all"
            >
              <div>
                <div className="aspect-[16/9] overflow-hidden rounded-xl mb-5">
                  <Image
                    src={venture.img}
                    alt={venture.name}
                    width={1000}
                    height={1000}
                    className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <h3 className="text-xl font-semibold text-[#1D2955] mb-1">
                  {venture.name}
                </h3>
                <p className="text-[12px] text-gray-500 mb-3 font-normal">
                  {venture.industry}
                </p>
                <p className="text-gray-700 text-[15px] leading-relaxed mb-5">
                  {venture.description}
                </p>
              </div>

              <div>
                <Link
                  href={venture.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline  mt-auto py-2 text-sm font-medium bg-gold-500 px-6 text-[#1D2955] rounded-full hover:opacity-90 transition`}
                >
                  Visit Website
                </Link>
              </div>


            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
