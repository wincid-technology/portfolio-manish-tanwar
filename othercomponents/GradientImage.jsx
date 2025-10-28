"use client";
import React from "react";
import Image from "next/image";
import { HoverBorderGradient2 } from "@/components/ui/hover-border-gradient copy";

export function HoverBorderGradientImageDemo() {
  return (
    <div className="text-center">
      <HoverBorderGradient2
        containerClassName="rounded-full"
        as="button"
        className="text-white hover:text-gold-500 text-lg bg-transparent transition-all duration-200">
        
        <Image src={'/image/image.png'} alt='Logo' width={1000} height={1000} className='w-40 object-cover rounded-full' />
      </HoverBorderGradient2>
    </div>
  );
}
