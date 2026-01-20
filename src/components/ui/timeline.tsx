"use client";
import {
  useMotionValueEvent,
  useScroll,
  useTransform,
  motion,
} from "motion/react";
import React, { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
  range?: string;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="w-full bg-[#ffffff3f] font-extrabold md:px-19 rounded-xl timeline-section"
      ref={containerRef}
    >
      <div className="max-w-7xl mx-auto py-8 px-4 md:px-8 lg:px-10">
      <h2 className="text-2xl md:text-4xl mb-3 text-black max-w-4xl">
          Event Timeline
        </h2>
      </div>  

      <div ref={ref} className="relative max-w-7xl mx-auto pb-20">
        {data.map((item: TimelineEntry, index) => (
          <div
            key={index}
            className="flex justify-start pt-6 md:pt-12 md:gap-6"
          >
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-20 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="h-8 absolute left-0 md:-left-6 w-8 rounded-full bg-[#f8fafc] flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-neutral-200 border border-neutral-300" />
              </div>
              <div className="hidden md:block md:pl-8">
                <h3 className="text-lg md:text-2xl font-semibold text-neutral-700">
                  {item.title}
                </h3>
                {item.range && (
                  <p className="mt-1 text-xs text-neutral-500">{item.range}</p>
                )}
              </div>
            </div>

            <div className="relative pl-16 pr-4 md:pl-8 w-full">
              <h3 className="md:hidden block text-xl mb-1 text-left font-semibold text-neutral-700">
                {item.title}
              </h3>
              {item.range && (
                <p className="md:hidden block text-xs mb-2 text-neutral-500">{item.range}</p>
              )}
              {item.content}
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
        className="absolute md:-left-2 left-9 top-0 overflow-hidden w-0.5 z-0 bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-0% via-neutral-200 to-transparent to-99% mask-[linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] "
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
              background: 'linear-gradient(to top, #046A38 0%, #046A38 14%, #FF671F 14%, #FF671F 28%, #FFFFFF 28%, #FFFFFF 42%, #046A38 42%, #046A38 56%, #FF671F 56%, #FF671F 70%, #FFFFFF 70%, #FFFFFF 84%, #046A38 84%, #046A38 100%)',
            }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full z-0"
          />
        </div>
      </div>
    </div>
  );
};
