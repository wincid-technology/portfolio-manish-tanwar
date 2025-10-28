"use client";
import React from "react";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";

export function HoverBorderGradientDemo() {
  return (
    <div className="text-center">
      <HoverBorderGradient
        containerClassName="rounded-full"
        as="button"
        className="text-white hover:text-gold-500 text-lg bg-transparent transition-all duration-200">
        
        <span>Discover Ventures</span>
      </HoverBorderGradient>
    </div>
  );
}
