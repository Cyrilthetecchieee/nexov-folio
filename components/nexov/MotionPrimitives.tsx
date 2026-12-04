"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface SectionPillProps {
  label: string;
  dark?: boolean;
}

export function SectionPill({ label, dark = false }: SectionPillProps) {
  return (
    <div className="inline-flex items-center">
      <span
        className="text-[14px] md:text-[16px] font-medium tracking-[0.06em] uppercase"
        style={{ color: dark ? "#EDFAFF" : "#080840" }}
      >
        {label}
      </span>
    </div>
  );
}

interface AnimatedWordsProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  as?: "h1" | "h2" | "h3" | "p";
  delayChildren?: number;
}

export function AnimatedWords({
  text,
  className = "",
  style,
  as = "h2",
  delayChildren = 0,
}: AnimatedWordsProps) {
  const Tag = motion[as];
  const words = text.split(" ");

  return (
    <Tag
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={{
        visible: { transition: { staggerChildren: 0.05, delayChildren } },
        hidden: {},
      }}
    >
      {words.map((word, i) => (
        <React.Fragment key={`${word}-${i}`}>
          <span className="nexov-word-mask">
            <motion.span
              variants={{
                hidden: { y: "115%", opacity: 0 },
                visible: {
                  y: 0,
                  opacity: 1,
                  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </React.Fragment>
      ))}
    </Tag>
  );
}

interface NexovLogoProps {
  size?: "sm" | "md" | "lg";
  onDark?: boolean;
}

export function NexovLogo({ size = "md", onDark = false }: NexovLogoProps) {
  const dimensions = {
    sm: { width: 108, height: 40 },
    md: { width: 128, height: 48 },
    lg: { width: 180, height: 68 },
  }[size];

  return (
    <a
      href="#home"
      aria-label="NEXOV Home"
      className={`inline-flex items-center justify-center overflow-hidden transition-transform duration-200 hover:scale-[1.02] ${
        onDark
          ? "rounded-xl bg-[#090616] px-2 py-1"
          : "rounded-full bg-[#090616] px-3.5 py-1.5 shadow-sm border border-[#D0E6F8]/40"
      }`}
    >
      <Image
        src="/images/nexov-logo-wordmark.jpg"
        alt="NEXOV Logo"
        width={dimensions.width}
        height={dimensions.height}
        priority
        className="object-contain select-none"
      />
    </a>
  );
}

interface DashedCtaButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "navy" | "white";
}

export function DashedCtaButton({
  label,
  href,
  onClick,
  variant = "navy",
}: DashedCtaButtonProps) {
  const isNavy = variant === "navy";
  const content = (
    <span
      className="group inline-flex items-center gap-2 p-1.5 rounded-full border-[1.5px] transition-all duration-300 cursor-pointer"
      style={{
        borderColor: isNavy ? "#080840" : "#FFFFFF",
      }}
    >
      <span
        className="w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5"
        style={{
          backgroundColor: isNavy ? "#080840" : "#FFFFFF",
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 5L13 12L6 19"
            stroke={isNavy ? "#FFFFFF" : "#080840"}
            strokeWidth="2.5"
            strokeLinecap="square"
            strokeDasharray="4 5"
          />
          <path
            d="M13 5L20 12L13 19"
            stroke={isNavy ? "#FFFFFF" : "#080840"}
            strokeWidth="2.5"
            strokeLinecap="square"
            strokeDasharray="4 5"
          />
        </svg>
      </span>
      <span
        className="h-11 md:h-12 px-6 md:px-7 rounded-full flex items-center justify-center font-editorial text-[19px] md:text-[21px] tracking-[0.01em] whitespace-nowrap transition-colors duration-300"
        style={{
          backgroundColor: isNavy ? "#080840" : "#FFFFFF",
          color: isNavy ? "#FFFFFF" : "#080840",
        }}
      >
        {label}
      </span>
    </span>
  );

  if (href) {
    return (
      <a href={href} className="inline-block no-underline">
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="bg-transparent border-0 p-0">
      {content}
    </button>
  );
}
