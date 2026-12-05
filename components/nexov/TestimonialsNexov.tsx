"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Star } from "lucide-react";

interface TestimonialItem {
  number: string;
  category: string;
  rating: string;
  quote: string;
  author: string;
  role: string;
  image: string;
  imageAlt: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    number: "01",
    category: "UI/UX Design",
    rating: "5/5",
    quote:
      '"Nexov transformed our product from a rough concept into a polished, production-ready platform. The attention to detail in every interaction was remarkable."',
    author: "Thomas Carter",
    role: "CEO, TechCorp Inc.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    imageAlt: "UI/UX platform interface preview",
  },
  {
    number: "02",
    category: "E-Commerce",
    rating: "5/5",
    quote:
      '"Our conversion rate tripled after the ShopNexov platform went live. The team delivered ahead of schedule and the quality exceeded every expectation."',
    author: "Sarah Rahman",
    role: "Head of Product, RetailX Ltd.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    imageAlt: "ShopNexov e-commerce storefront preview",
  },
  {
    number: "03",
    category: "Mobile App Development",
    rating: "5/5",
    quote:
      '"FitTrack hit 50,000 downloads in the first month. Nexov\'s mobile expertise and clean architecture made the entire build process smooth and transparent."',
    author: "Arjun Kumar",
    role: "Founder, HealthFirst",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop",
    imageAlt: "FitTrack mobile application preview",
  },
  {
    number: "04",
    category: "Branding",
    rating: "5/5",
    quote:
      '"The Lumina identity system was everything we imagined and more. Nexov Studio captured our voice perfectly — every touchpoint feels intentional and alive."',
    author: "Maya Lopes",
    role: "Creative Director, Lumina Studios",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Lumina brand identity preview",
  },
];

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function TestimonialsNexov() {
  // Only ONE item open at a time; item 02 (index 1) is open on mount
  const [openIndex, setOpenIndex] = useState<number>(1);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section
      id="testimonials"
      className="relative w-full bg-[#FEFEFF] overflow-hidden select-none py-[80px] lg:py-[100px] px-6 sm:px-12 lg:px-16 border-b border-[#D0E6F8]"
    >
      <style>{`
        #testimonials .nexov-testimonial-serif {
          font-family: var(--font-display);
        }

        #testimonials .nexov-testimonial-sans {
          font-family: var(--font-ui);
        }
      `}</style>

      <div className="max-w-[1472px] mx-auto flex flex-col gap-12 lg:gap-16">
        {/* 1. Header Row */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: LUXURY_EASE }}
          className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-8 lg:gap-12"
        >
          {/* Left Block */}
          <div className="max-w-[640px] flex flex-col gap-4 lg:gap-6">
            <div className="inline-flex items-center">
              <span className="nexov-testimonial-sans font-normal text-[20px] lg:text-[24px] leading-[1.2] tracking-[-0.02em] text-[#080840]">
                Testimonials
              </span>
            </div>

            <h2 className="nexov-testimonial-serif font-normal text-[44px] sm:text-[60px] lg:text-[76px] leading-[1.15] lg:leading-[1.2] tracking-[-0.04em] text-[#080840] m-0">
              Trusted Voices Behind Our Work
            </h2>
          </div>

          {/* Right Block */}
          <p className="nexov-testimonial-sans font-normal text-[18px] sm:text-[20px] lg:text-[24px] leading-[1.6] tracking-[-0.02em] text-[#080840]/80 max-w-[543px] m-0">
            From UI/UX platforms and high-converting e-commerce builds to mobile
            applications and brand identity systems, explore client perspectives
            across NEXOV engagements.
          </p>
        </motion.div>

        {/* 2. Editorial Accordion List */}
        <div className="flex flex-col border-b border-[#080840]/15">
          {TESTIMONIALS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                  ease: LUXURY_EASE,
                }}
                className="border-t border-[#080840]/15"
              >
                {/* Header Button */}
                <button
                  type="button"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                  className={`group w-full text-left cursor-pointer flex items-center justify-between bg-transparent border-0 px-0 pt-[28px] sm:pt-[32px] lg:pt-[36px] transition-all duration-300 ${
                    isOpen
                      ? "pb-[16px] lg:pb-[20px]"
                      : "pb-[28px] sm:pb-[32px] lg:pb-[36px]"
                  }`}
                >
                  {/* Left Group: Item Number + Category Title + 5/5 Rating */}
                  <div className="flex items-baseline sm:items-center gap-[24px] sm:gap-[40px] lg:gap-[56px] flex-1 pr-4 min-w-0">
                    <span
                      className={`nexov-testimonial-serif text-[24px] sm:text-[30px] lg:text-[36px] tracking-[-0.02em] shrink-0 transition-colors duration-300 ${
                        isOpen
                          ? "text-[#080840]"
                          : "text-[#080840]/60 group-hover:text-[#080840]"
                      }`}
                    >
                      {item.number}
                    </span>

                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 min-w-0">
                      <span
                        className={`nexov-testimonial-serif transition-all duration-300 ${
                          isOpen
                            ? "text-[28px] sm:text-[38px] lg:text-[46px] leading-[1.2] text-[#080840]"
                            : "text-[22px] sm:text-[28px] lg:text-[34px] leading-[1.3] text-[#080840]/90 group-hover:text-[#080840]"
                        }`}
                      >
                        {item.category}
                      </span>

                      <span
                        className={`nexov-testimonial-sans inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] sm:text-[13px] font-medium tracking-[-0.01em] border transition-all duration-300 ${
                          isOpen
                            ? "bg-[#EDFAFF] border-[#D0E6F8] text-[#080840]"
                            : "bg-[#F5FBFE] border-[#D0E6F8]/80 text-[#080840]/75 group-hover:bg-[#EDFAFF] group-hover:text-[#080840]"
                        }`}
                      >
                        <span className="inline-flex items-center gap-0.5 text-[#3A70C8]">
                          {Array.from({ length: 5 }).map((_, starIdx) => (
                            <Star
                              key={starIdx}
                              className="w-3 h-3 fill-[#3A70C8] text-[#3A70C8]"
                            />
                          ))}
                        </span>
                        <span className="font-semibold">{item.rating}</span>
                      </span>
                    </div>
                  </div>

                  {/* Right Circular Indicator */}
                  <span
                    className={`w-[44px] h-[44px] lg:w-[48px] lg:h-[48px] rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-[#EDFAFF] text-[#080840] border border-[#D0E6F8] rotate-180"
                        : "bg-[#080840] text-[#EDFAFF] group-hover:bg-[#3A70C8] rotate-0"
                    }`}
                  >
                    <ChevronDown
                      className="w-[20px] h-[20px] lg:w-[24px] lg:h-[24px]"
                      strokeWidth={2.4}
                    />
                  </span>
                </button>

                {/* Expandable Testimonial Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{
                        opacity: 1,
                        height: "auto",
                        transition: {
                          height: { duration: 0.45, ease: LUXURY_EASE },
                          opacity: { duration: 0.35, delay: 0.1 },
                        },
                      }}
                      exit={{
                        opacity: 0,
                        height: 0,
                        transition: {
                          height: { duration: 0.35, ease: LUXURY_EASE },
                          opacity: { duration: 0.2 },
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pl-[42px] sm:pl-[66px] lg:pl-[84px] pr-2 pt-2 pb-[32px] lg:pb-[40px] flex flex-col md:flex-row md:justify-between md:items-center gap-6 lg:gap-12">
                        {/* Quote & Client Attribution */}
                        <div className="max-w-[700px] flex flex-col gap-4">
                          <p className="nexov-testimonial-quote nexov-testimonial-sans font-normal text-[15px] sm:text-[17px] lg:text-[18px] leading-[1.75] text-[#080840]/80 m-0">
                            {item.quote}
                          </p>

                          <div className="nexov-testimonial-sans flex flex-wrap items-center gap-2.5 pt-0.5">
                            <span
                              className="w-6 h-[2px] rounded-full shrink-0"
                              style={{
                                background:
                                  "linear-gradient(110deg, #00D9FF 0%, #0A52FF 32%, #7135FF 65%, #ED36F5 100%)",
                              }}
                            />
                            <span className="text-[15px] sm:text-[16px] font-medium text-[#080840]">
                              {item.author}
                            </span>
                            <span className="text-[#080840]/40">—</span>
                            <span className="text-[14px] sm:text-[15px] font-normal text-[#3A70C8]">
                              {item.role}
                            </span>
                          </div>
                        </div>

                        {/* Signature Capsule Image Preview */}
                        <div
                          className="group/capsule relative w-full sm:w-[260px] md:w-[280px] lg:w-[320px] h-[90px] sm:h-[100px] lg:h-[110px] rounded-full overflow-hidden border border-[#D0E6F8] bg-[#EDFAFF] shrink-0"
                          style={{
                            boxShadow:
                              "0 10px 25px -8px rgba(8, 8, 64, 0.16)",
                          }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover/capsule:scale-[1.08]"
                          />
                          <div className="absolute inset-0 bg-[#080840]/5 pointer-events-none" />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
