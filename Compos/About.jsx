'use client'
import ScrollFloat from '@/othercomponents/ScrollFloat'
import { TracingBeamDemo } from '@/othercomponents/TracingBeam'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="py-5 flex justify-center flex-col items-center bg-white">
      {/* <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl md:text-5xl  font-extrabold my-4 leading-tight"
      >
        About Me
      </motion.h1> */}
      <ScrollFloat
        animationDuration={1}
        ease='back.inOut(2)'
        scrollStart='center bottom+=50%'
        scrollEnd='bottom bottom-=40%'
        stagger={0.03}
        textClassName='text-4xl md:text-6xl text-[#1D2955]'
      >
        About Manish
      </ScrollFloat>
      <p className="text-[15px] mt-1 text-slate-600 max-w-4xl text-center">
          Manish Tanwar is a seasoned entrepreneur with a 20+ year track record of launching and
            leading successful ventures across multiple sectors. Known for his leadership in education,
            manufacturing, and technology, Manish brings a deep commitment to innovation, quality, and
            long-lasting impact.
        </p>
      <TracingBeamDemo />
      
    </section>
  )
}