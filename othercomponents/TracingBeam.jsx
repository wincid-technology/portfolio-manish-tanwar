"use client";

import { TracingBeam } from "@/components/ui/tracing-beam";
import React from "react";
import ScrollReveal from "./ScrollReveal";
import { InView } from "@/components/ui/in-view";

export function TracingBeamDemo() {
  return (
    <TracingBeam className="md:px-20 mt-10">
      <div className="max-w-4xl lg:max-w-7xl mx-auto max-md:px-10 antialiased pt-4 relative">
        {dummyContent.map((item, index) => (
          <div key={`content-${index}`} className="mb-10">
            {/* Badge */}
            <h2 className="bg-gold-500 text-white rounded-full text-sm w-fit px-4 py-1 mb-4">
              {item.badge}
            </h2>

            <InView
              variants={{
                hidden: { opacity: 0, y: 100, filter: 'blur(4px)' },
                visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
              }}
              viewOptions={{ margin: '0px 0px -200px 0px' }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <div className=''>
                <p className='text-3xl mb-4 font-semibold text-[#1D2955]'>
                  {item.title}
                </p>
              </div>
            </InView>

            {/* Description */}
            <div className="leading-relaxed tracking-normal text- text-gray-500 prose prose-sm">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </TracingBeam>
  );
}

const dummyContent = [
  {
    title: "Founded My First Tech Venture",
    description: (
      <>
        <p>
          Embarked on my entrepreneurial journey by launching my first
          technology-driven startup focused on digital transformation.
          This venture laid the foundation for my passion for innovation,
          problem-solving, and building impactful solutions from the ground up.
        </p>
      </>
    ),
    badge: "2010",
  },
  {
    title: "Achieved Major Customer Milestone",
    description: (
      <>
        <p>
          Reached a significant growth milestone as the company surpassed
          $1 million in annual revenue. Strengthened long-term partnerships,
          expanded client portfolios, and focused on sustainable, customer-centric
          growth through data-driven strategies.
        </p>
      </>
    ),
    badge: "2015",
  },
  {
    title: "Expanded into Diverse Industries",
    description: (
      <>
        <p>
          Successfully launched three additional ventures across technology,
          manufacturing, and design sectors. Each business reflected a deep
          understanding of market dynamics and a commitment to excellence,
          setting new benchmarks for quality and innovation.
        </p>
      </>
    ),
    badge: "2018",
  },
  {
    title: "Leading a Group of Seven Ventures",
    description: (
      <>
        <p>
          Built and scaled seven successful companies under one vision.
          Each venture operates with unique goals but shares a unified
          mission — to deliver innovation, inspire leadership, and create
          lasting impact in every industry we touch.
        </p>
      </>
    ),
    badge: "2020",
  },
  {
    title: "Global Recognition & Strategic Partnerships",
    description: (
      <>
        <p>
          Formed strategic alliances with international partners and expanded
          operations globally. Recognized for excellence in entrepreneurship,
          innovation, and leadership, driving a culture of continuous learning
          and global collaboration.
        </p>
      </>
    ),
    badge: "2023",
  },
];
