'use client'

import Image from 'next/image'
import { gsap } from 'gsap'
import ScrollToPlugin from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollToPlugin)

export default function Footer() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      gsap.to(window, {
        scrollTo: { y: element, offsetY: 60 }, // adjust offset for fixed navbar
        duration: 0.1,
        ease: 'power3.out',
      })
    }
  }

  return (
    <footer className="bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 py-10 px-10 tracking-wide">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-wrap items-center md:justify-between max-md:flex-col gap-6">
          {/* Logo */}
          <div>
            <button onClick={() => scrollToSection('home')}>
              <Image
                src="/logo/mt2-white.png"
                alt="logo"
                width={1000}
                height={1000}
                className="w-20"
              />
            </button>
          </div>

          {/* Navigation Links */}
          <ul className="flex items-center justify-center flex-wrap gap-y-2 md:justify-end space-x-6">
            <li>
              <button
                onClick={() => scrollToSection('home')}
                className="text-[#1D2955] hover:opacity-80 font-semibold text-base cursor-pointer"
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection('about')}
                className="text-[#1D2955] hover:opacity-80 font-semibold text-base cursor-pointer"
              >
                About
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection('ventures')}
                className="text-[#1D2955] hover:opacity-80 font-semibold text-base cursor-pointer"
              >
                Ventures
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-[#1D2955] hover:opacity-80 font-semibold text-base cursor-pointer"
              >
                Contact
              </button>
            </li>
          </ul>
        </div>

        <hr className="my-6 border-gray-800" />

        <p className="text-center text-[#1D2955] text-base">
          © <b>Manish Tanwar</b>. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
