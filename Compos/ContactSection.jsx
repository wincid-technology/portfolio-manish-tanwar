'use client'

import ScrollFloat from '@/othercomponents/ScrollFloat'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { BiEnvelope, BiPhoneCall } from 'react-icons/bi'
import { GoLocation } from 'react-icons/go'
import Link from 'next/link'
import { FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import { RiSendPlaneFill } from "react-icons/ri"
import emailjs from '@emailjs/browser'
import toast, { Toaster } from 'react-hot-toast'

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const fullName = `${formData.firstName} ${formData.lastName}`

    emailjs.send(
      'service_xth4u8g',
      'template_lumj4wv',
      {
        name: fullName,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
      },
      'C0-OlsvZo3IoQQgvk'
    )
      .then(() => {
        toast.success('Message sent successfully! 🎉')
        setFormData({
          firstName: '',
          lastName: '',
          phone: '',
          email: '',
          message: ''
        })
      })
      .catch((error) => {
        console.error('EmailJS Error:', error)
        toast.error('Something went wrong. Please try again.')
      })
  }

  return (
    <section id="contact" className="py-10 bg-gradient-to-t from-[#1D2955] to-[#071133] relative">
      
      <div className="max-w-7xl max-lg:max-w-3xl mx-auto p-4">
        <div className="text-center px-6">
          <ScrollFloat
            animationDuration={1}
            ease='back.inOut(2)'
            scrollStart='center bottom+=50%'
            scrollEnd='bottom bottom-=40%'
            stagger={0.03}
            textClassName='text-4xl md:text-6xl text-white'
          >
            Contact Us
          </ScrollFloat>
          <p className="text-gold-500 max-w-3xl mx-auto">
            Have an idea you’re excited about or a brand that needs a fresh perspective? I’d love to hear from you! Let’s brainstorm, create, and turn your vision into something truly remarkable.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 items-center p-2 bg-white [box-shadow:0_2px_10px_-3px_rgba(115,120,131,0.6)] rounded-lg mt-12">
          {/* Left side */}
          <div className="lg:col-span-2 bg-gold-500 rounded-lg p-6 min-h-[45vh] h-full  relative overflow-hidden">
            <h3 className="text-[24px] text-[#071133] font-semibold">Get in touch</h3>
            <p className="text-[17px] text-[#fff] leading-relaxed mt-1">
              Let’s connect! Fill out the form below or drop us a message.
            </p>

            <div className="mt-16 relative z-50">
              <ul className="space-y-5">
                <li className="flex items-center text-[#071133] hover:opacity-80">
                  <BiEnvelope className='size-5' />
                  <Link href={"mailto:gcaaptech@gmail.com"} className="text-[15px] ml-4 font-medium">
                    gcaaptech@gmail.com
                  </Link>
                </li>
                <li className="flex items-center text-[#071133] hover:opacity-80">
                  <BiPhoneCall className='size-5' />
                  <Link href="tel:9214089242" className="text-[15px] ml-4 font-medium">
                    +91 92140 89242
                  </Link>
                </li>
                <li className="flex items-center text-[#071133] hover:opacity-80">
                  <GoLocation className='size-5' />
                  <Link href={"https://share.google/oWyH01IcMFYgc0z1D"} className="text-[15px] ml-4 font-medium">
                    Aptech Computer Education Ajmer, Rajasthan 305001
                  </Link>
                </li>
              </ul>

              <ul className="flex flex-wrap gap-y-4 gap-x-5 mt-16">
                <li className="bg-white hover:bg-slate-200 h-9 w-9 cursor-pointer rounded-full flex items-center justify-center shrink-0">
                  <Link href={'https://wa.me/919214089242'} target='_blank' title='Chat on Whatsapp'>
                    <FaWhatsapp className='text-[#071133] size-5' />
                  </Link>
                </li>
                <li className="bg-white hover:bg-slate-200 h-9 w-9 cursor-pointer rounded-full flex items-center justify-center shrink-0">
                  <Link href="https://www.instagram.com/nutberryfood/?igsh=M3h6OHZrcTc2ZXNq&utm_source=ig_contact_invite#" target='_blank'>
                    <FaInstagram className='text-[#071133] size-5' />
                  </Link>
                </li>
                <li className="bg-white hover:bg-slate-200 h-9 w-9 cursor-pointer rounded-full flex items-center justify-center shrink-0">
                  <Link href="https://www.linkedin.com/in/manish-tanwar-ajm" target='_blank'>
                    <FaLinkedinIn className='text-[#071133] size-5' />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="absolute -bottom-24 -right-24 w-60 h-40 rounded-full bg-[#071133]"></div>
          </div>

          {/* Form */}
          <div className="px-4 sm:px-8 py-4 lg:col-span-3">
            <form onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-8">
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" className="px-2 py-3 bg-white w-full text-sm text-slate-900 border-b border-gray-300 focus:border-slate-900 outline-none" required />
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" className="px-2 py-3 bg-white w-full text-sm text-slate-900 border-b border-gray-300 focus:border-slate-900 outline-none" />
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone No." maxLength={10} className="px-2 py-3 bg-white w-full text-sm text-slate-900 border-b border-gray-300 focus:border-slate-900 outline-none" />
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="px-2 py-3 bg-white w-full text-sm text-slate-900 border-b border-gray-300 focus:border-slate-900 outline-none" required />
                <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Write Message" className="px-2 pt-3 bg-white w-full text-sm text-slate-900 border-b border-gray-300 focus:border-slate-900 outline-none col-span-full" required></textarea>
              </div>
              <button type="submit" className="mt-12 flex items-center gap-2 justify-center text-sm font-medium lg:ml-auto max-lg:w-full rounded-full px-4 py-3 tracking-wide cursor-pointer text-[#071133] bg-gold-500 hover:bg-gold-600 hover:text-white">
                <RiSendPlaneFill className='size-6' /> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
