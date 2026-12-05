"use client";

import React from "react";
import Image from "next/image";
import { Phone } from "lucide-react";
import { CORE_NEXOV_STACK, type BrandLogoItem } from "./BrandLogos";

/**
 * NEXOV Technology Marquee Section (Blaze Architecture)
 *
 * Centered NEXOV studio pill card + editorial headline & studio statement inside
 * `max-w-[1280px]`, followed by two full-bleed opposite-direction infinite CSS
 * marquee rows (`35s` left & `30s` right) displaying official NEXOV stack logos.
 */

// Split NEXOV's verified 13-technology stack across two balanced marquee rows
const ROW_1_TECH: BrandLogoItem[] = CORE_NEXOV_STACK.slice(0, 7); // Next.js, React, TypeScript, JavaScript, Tailwind CSS, Node.js, PostgreSQL
const ROW_2_TECH: BrandLogoItem[] = CORE_NEXOV_STACK.slice(7); // Prisma, React Native, Flutter, Swift, Figma, Vercel

// Repeat each array 4x so `translateX(-25%)` produces an exact, seamless infinite loop
const TRACK_1: BrandLogoItem[] = [
  ...ROW_1_TECH,
  ...ROW_1_TECH,
  ...ROW_1_TECH,
  ...ROW_1_TECH,
];
const TRACK_2: BrandLogoItem[] = [
  ...ROW_2_TECH,
  ...ROW_2_TECH,
  ...ROW_2_TECH,
  ...ROW_2_TECH,
];

export default function TechMarqueeNexov() {
  return (
    <section
      id="technology"
      className="nexov-tech-blaze w-full bg-[#F5FBFE] py-16 md:py-[120px] overflow-hidden border-b border-[#D0E6F8] selection:bg-[#080840] selection:text-white"
    >
      <style>{`
        .nexov-tech-blaze {
          font-family: var(--font-ui);
        }

        .nexov-tech-blaze .nexov-tech-serif {
          font-family: var(--font-display);
        }

        @keyframes nexov-marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-25%); }
        }

        @keyframes nexov-marquee-right {
          0% { transform: translateX(-25%); }
          100% { transform: translateX(0); }
        }
      `}</style>

      {/* Top Centered Studio Pill + Editorial Copy (constrained to 1280px) */}
      <div className="max-w-[1280px] mx-auto px-6">
        {/* 1. Studio Host Pill Card */}
        <div className="flex flex-col items-center mb-[28px]">
          <div className="inline-flex items-center gap-[12px] bg-white border border-[#D0E6F8] rounded-[50px] p-[8px] sm:p-[10px] pr-[16px] shadow-[0_2px_12px_rgba(8,8,64,0.06)]">
            <div className="w-[36px] sm:w-[44px] h-[36px] sm:h-[44px] rounded-full bg-[#080840] flex items-center justify-center overflow-hidden border border-[#D0E6F8] px-1.5 shrink-0">
              <Image
                src="/images/nexov-logo-transparent.png"
                alt="NEXOV Studio"
                width={34}
                height={10}
                className="object-contain"
              />
            </div>

            <div className="leading-tight">
              <p className="text-[13px] sm:text-[14px] font-semibold text-[#080840] m-0">
                NEXOV Engineering
              </p>
              <p className="text-[11px] sm:text-[12px] text-[#3A70C8] font-normal m-0 mt-0.5">
                Erode, India · Registered 2023
              </p>
            </div>

            <a
              href="#contact"
              aria-label="Contact NEXOV"
              title="Start a conversation with NEXOV"
              className="w-[28px] sm:w-[32px] h-[28px] sm:h-[32px] bg-[#EDFAFF] rounded-full flex items-center justify-center text-[#080840] hover:bg-[#D0E6F8] transition-colors cursor-pointer ml-1 sm:ml-2 no-underline shrink-0"
            >
              <Phone size={12} className="fill-[#080840] text-[#080840]" />
            </a>
          </div>
        </div>

        {/* 2. Editorial Heading & Studio Quote */}
        <div className="max-w-[680px] mx-auto text-center mb-[48px]">
          <h2 className="nexov-tech-serif font-normal text-[38px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[-0.04em] text-[#080840] m-0 mb-4">
            Powered by Modern Technology
          </h2>
          <p className="nexov-tech-quote max-w-[540px] mx-auto text-[15px] sm:text-[17px] text-[#343B5B] font-normal leading-[1.65] px-4 m-0">
            &ldquo;Registered in 2023 in Erode, India, we engineer fast, reliable
            web platforms, cross-platform mobile apps, and scalable APIs – using
            proven modern frameworks built to evolve alongside your business.&rdquo;
          </p>
        </div>
      </div>

      {/* 3. Full-Bleed Double-Row Opposite-Direction Logo Marquee */}
      <div className="flex flex-col gap-[12px]">
        {/* Row 1 — Scrolls Left (35s linear infinite) */}
        <div className="relative flex overflow-hidden group">
          <div
            className="flex whitespace-nowrap min-w-full"
            style={{ animation: "nexov-marquee-left 35s linear infinite" }}
          >
            {TRACK_1.map((tech, idx) => (
              <div
                key={`r1-${tech.id}-${idx}`}
                className="inline-flex items-center gap-[10px] sm:gap-[14px] bg-white border border-[#D0E6F8] rounded-full pl-[8px] pr-[24px] sm:pr-[36px] py-[8px] sm:py-[10px] h-14 sm:h-[72px] mr-[16px] shrink-0 shadow-[0_2px_10px_rgba(8,8,64,0.04)]"
              >
                <span className="w-10 sm:w-[52px] h-10 sm:h-[52px] bg-[#F5FBFE] rounded-full flex items-center justify-center overflow-hidden border border-[#D0E6F8] shrink-0">
                  {tech.render(26)}
                </span>
                <span className="nexov-tech-serif text-[20px] sm:text-[28px] md:text-[32px] font-normal text-[#080840] tracking-[-0.02em] leading-[1.2]">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 — Scrolls Right (30s linear infinite) */}
        <div className="relative flex overflow-hidden group">
          <div
            className="flex whitespace-nowrap min-w-full"
            style={{ animation: "nexov-marquee-right 30s linear infinite" }}
          >
            {TRACK_2.map((tech, idx) => (
              <div
                key={`r2-${tech.id}-${idx}`}
                className="inline-flex items-center gap-[10px] sm:gap-[14px] bg-white border border-[#D0E6F8] rounded-full pl-[8px] pr-[24px] sm:pr-[36px] py-[8px] sm:py-[10px] h-14 sm:h-[72px] mr-[16px] shrink-0 shadow-[0_2px_10px_rgba(8,8,64,0.04)]"
              >
                <span className="w-10 sm:w-[52px] h-10 sm:h-[52px] bg-[#F5FBFE] rounded-full flex items-center justify-center overflow-hidden border border-[#D0E6F8] shrink-0">
                  {tech.render(26)}
                </span>
                <span className="nexov-tech-serif text-[20px] sm:text-[28px] md:text-[32px] font-normal text-[#080840] tracking-[-0.02em] leading-[1.2]">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
