'use client'

import { useEffect } from 'react'
import { gsap } from 'gsap'
import ScrollToPlugin from 'gsap/ScrollToPlugin'
import { TextEffect } from '@/components/motion-primitives/text-effect'
import { HoverBorderGradientDemo } from '@/othercomponents/GradientButton'
import { HoverBorderGradientImageDemo } from '@/othercomponents/GradientImage'
import LightRays from '@/othercomponents/LightRays'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'

gsap.registerPlugin(ScrollToPlugin)

export default function Hero() {

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      gsap.to(window, {
        scrollTo: {
          y: element,
          offsetY: 60, // adjust if navbar height differs
        },
        duration: 0.1,
        ease: 'power2.out',
      })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-t from-[#1D2955] to-[#071133] text-white px-6"
    >
      {/* Background */}
      <div className="absolute inset-0 h-full w-full z-0">
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="absolute inset-0 h-full w-full"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center flex flex-col items-center max-w-5xl">
        <HoverBorderGradientImageDemo />

        <TextEffect
          per="char"
          as="h1"
          className="text-4xl md:text-6xl font-extrabold my-4 leading-tight"
          preset="fade"
        >
          Manish Tanwar
        </TextEffect>

        <TypeAnimation sequence={[ 'Entrepreneur', 1500, 'Visionary Leader', 1500, 'Innovator', 1500, ]} wrapper="p" speed={40} className="text-xl uppercase font-semibold text-gold-500 mb-3 md:mb-8" repeat={Infinity} />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-slate-200 leading-relaxed mb-10 font-extralight text-sm md:text-xl"
        >
          Igniting visionary ideas into groundbreaking, sustainable ventures that
          drive transformative impact across education, manufacturing, technology,
          healthcare, sustainability, and beyond.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            onClick={() => scrollToSection('contact')}
            type="button"
            className="bg-gold-500 cursor-pointer flex items-center hover:bg-gold-600 text-lg text-[#071133] font-medium rounded-full px-10 py-3 transition-all shadow-md hover:shadow-lg"
          >
            Get Started
          </a>

          <a className='cursor-pointer' onClick={() => scrollToSection('ventures')}>
            <HoverBorderGradientDemo />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
