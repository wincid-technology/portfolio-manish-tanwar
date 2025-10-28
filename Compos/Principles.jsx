'use client'

import AnimatedContent from '@/othercomponents/AnimatedContent'
import ScrollFloat from '@/othercomponents/ScrollFloat'
import { motion } from 'framer-motion'
import { FaLightbulb, FaLeaf, FaHandshake, FaBalanceScale } from 'react-icons/fa'

export default function CoreValues() {
  const values = [
    {
      icon: <FaBalanceScale className="text-gold-500 mx-auto text-4xl mb-4" />,
      title: 'Integrity',
      description:
        'Building trust through honesty, transparency, and accountability in every endeavor.',
    },
    {
      icon: <FaLightbulb className="text-gold-500 mx-auto text-4xl mb-4" />,
      title: 'Innovation',
      description:
        'Pioneering ideas and solutions that redefine industries and create lasting impact.',
    },
    {
      icon: <FaLeaf className="text-gold-500 mx-auto text-4xl mb-4" />,
      title: 'Sustainability',
      description:
        'Driving growth with responsibility, ensuring a positive impact on people and the planet.',
    },
    {
      icon: <FaHandshake className="text-gold-500 mx-auto text-4xl mb-4" />,
      title: 'Collaboration',
      description:
        'Empowering teams and partnerships to achieve excellence through shared vision.',
    },
  ]

  return (
    <section id='principles' className="bg-white py-20 px-6 text-center text-[#071133]">
      <div className="lg:max-w-7xl max-w-6xl mx-auto flex justify-center flex-col items-center">
        <ScrollFloat
          animationDuration={1}
          ease='back.inOut(2)'
          scrollStart='center bottom+=50%'
          scrollEnd='bottom bottom-=40%'
          stagger={0.03}
          textClassName='text-4xl md:text-6xl text-[#1D2955]'
        >
          Core Principles
        </ScrollFloat>

        <p className="text-[15px] mt-1 text-slate-600 text-center max-w-2xl">
          These guiding principles shape every venture and decision, forming the foundation for our growth, innovation, and commitment to excellence.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
          {values.map((value, index) => (
            <AnimatedContent
            distance={150}
            direction="vertical"
            reverse={false}
            duration={1.2}
            ease="power3.out"
            initialOpacity={0.2}
            animateOpacity
            scale={1.1}
            threshold={0.2}
            delay={0.3}
            key={index}

          >
            <div
              className="bg-gradient-to-br from-white cursor-pointer to-slate-200 border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-gold-500/50 transition-all duration-300"
            >
              {value.icon}
              <h3 className="text-xl text-[#1D2955] font-semibold mb-2">{value.title}</h3>
              <p className="text-gray-500">{value.description}</p>
            </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  )
}
