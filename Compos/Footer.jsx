'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 py-10 px-10 tracking-wide">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-wrap items-center md:justify-between max-md:flex-col gap-6">
          {/* Logo */}
          <div>
            <Link href="/">
              <Image
                src="/logo/mt2-white.png"
                alt="logo"
                width={1000} // equivalent to w-36
                height={1000}
                className="w-20"
              />
            </Link>
          </div>

          {/* Navigation Links */}
          <ul className="flex items-center justify-center flex-wrap gap-y-2 md:justify-end space-x-6">
            <li>
              <Link href="/" className="text-[#1D2955] hover:opacity-80 font-semibold text-base">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-[#1D2955] hover:opacity-80 font-semibold text-base">
                About
              </Link>
            </li>
            <li>
              <Link href="/services" className="text-[#1D2955] hover:opacity-80 font-semibold text-base">
                Services
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-[#1D2955] hover:opacity-80 font-semibold text-base">
                Contact
              </Link>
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
