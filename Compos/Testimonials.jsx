'use client'

import AnimatedContent from '@/othercomponents/AnimatedContent'
import ScrollFloat from '@/othercomponents/ScrollFloat'
import { motion } from 'framer-motion'

const testimonials = [
  {
    name: "Aarav Mehta",
    role: "Founder, Mehta Tech Solutions",
    quote:
      "The professionalism and creativity exceeded my expectations. Our brand looks much more polished and engaging now.",
    image: "/clients/1.png",
  },
  {
    name: "Priya Sharma",
    role: "Marketing Head, FreshBite Foods",
    quote:
      "They understood our vision perfectly and brought it to life. The website looks elegant, performs well, and our sales increased by 40%.",
    image: "/clients/2.png",
  },
  {
    name: "Rohan Patel",
    role: "CEO, Patel Exports",
    quote:
      "Exceptional attention to detail and quick delivery. The designs stand out beautifully and have helped boost our client engagement.",
    image: "/clients/3.png",
  },
]

export default function Testimonials() {
  return (
    <div className="py-16 px-6 bg-white" id='testimonials'>
      <div className="text-center max-w-2xl mx-auto mb-12">
        <ScrollFloat
          animationDuration={1}
          ease='back.inOut(2)'
          scrollStart='center bottom+=50%'
          scrollEnd='bottom bottom-=40%'
          stagger={0.03}
          textClassName='text-4xl md:text-6xl text-[#1D2955]'
        >
          What Our Clients Say
        </ScrollFloat>


        <p className="text-[15px] mt-3 text-slate-600">
          Hear from our happy Indian clients about their experience working with us.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {testimonials.map((t, i) => (

          <AnimatedContent
          key={i}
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

          >
            <div className="p-8 rounded-2xl shadow-md border border-gray-200 bg-white hover:shadow-gold-400 transition-all duration-300">
              <div className="w-[80px] h-[80px] rounded-full overflow-hidden mx-auto -mt-14 border-4 border-[#263b86] shadow-md">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full h-full object-cover"
                />
              </div>


              <p className="text-[16px] mt-6 text-slate-700 leading-relaxed italic">
                “{t.quote}”
              </p>

              <h4 className="mt-4 text-[17px] font-semibold text-[#071133]">{t.name}</h4>
              <p className="text-[14px] text-gold-500">{t.role}</p>
            </div>
          </AnimatedContent>
        ))}
      </div>
    </div>
  )
}
