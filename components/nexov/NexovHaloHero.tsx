"use client";

import React from "react";
import Image from "next/image";
import {
  HaloArchHero,
  type HaloArchCardSpec,
  type HaloArchStat,
  type HaloArchWord,
} from "@/components/ui/halo-arch-hero";
import { NAV_LINKS } from "@/lib/nexov-data";

/**
 * 40 distinct NEXOV 9:16 cards matching the exact 40-slot 3D ring geometry
 * (20 cards per half-turn) so every slot in the closed arch and opened horizon
 * arc is unique, non-duplicated, and aligned edge-to-edge.
 */
const NEXOV_ARCH_CARDS: HaloArchCardSpec[] = [
  {
    eyebrow: "Selected Work · 2024",
    title: "DesignFlow Dashboard",
    subtitle: "UI/UX Design & Analytics",
    theme: "navy",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Selected Work · 2024",
    title: "ShopNexov Platform",
    subtitle: "Modern E-Commerce UI",
    theme: "white",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Selected Work · 2024",
    title: "FitTrack Pro",
    subtitle: "Mobile Application",
    theme: "royal",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Selected Work · 2023",
    title: "Lumina Identity",
    subtitle: "Branding & Visual System",
    theme: "ice",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Studio · Erode, India",
    title: "NEXOV Workspace",
    subtitle: "Design & Engineering",
    theme: "navy",
    image: "/images/why-nexov-banner.jpg",
  },
  {
    eyebrow: "UI/UX & Design",
    title: "Interface Systems",
    subtitle: "Figma · Wireframes · Flows",
    theme: "white",
    image:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Web Development",
    title: "Next.js Platforms",
    subtitle: "Fast, Scalable Web Apps",
    theme: "royal",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Mobile Engineering",
    title: "Flutter & React Native",
    subtitle: "Cross-Platform Apps",
    theme: "ice",
    image:
      "https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Backend & APIs",
    title: "Node.js & REST APIs",
    subtitle: "Reliable Architecture",
    theme: "navy",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Data Layer",
    title: "PostgreSQL & Prisma",
    subtitle: "Structured Databases",
    theme: "white",
    image:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Design Craft",
    title: "Brand Identity",
    subtitle: "Typography & Tokens",
    theme: "royal",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Web Experiences",
    title: "Progressive Web Apps",
    subtitle: "Responsive Across Devices",
    theme: "ice",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Process · 01",
    title: "Discover",
    subtitle: "Goals · Audience · Scope",
    theme: "navy",
    image:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Process · 02",
    title: "Plan & Design",
    subtitle: "Flows & Product Concepts",
    theme: "white",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Process · 03",
    title: "Build",
    subtitle: "TypeScript & Clean Code",
    theme: "royal",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Process · 04",
    title: "Launch & Support",
    subtitle: "Cloud Deploy & Handover",
    theme: "ice",
    image:
      "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Frontend Stack",
    title: "React & Tailwind CSS",
    subtitle: "Component Architecture",
    theme: "navy",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Native Ecosystem",
    title: "Swift & iOS Craft",
    subtitle: "Fluid Mobile Interfaces",
    theme: "white",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Custom Software",
    title: "Business Platforms",
    subtitle: "Built to Scale",
    theme: "royal",
    image:
      "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Integrations",
    title: "Connected Workflows",
    subtitle: "Third-Party APIs",
    theme: "ice",
    image:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Digital Growth",
    title: "SEO & Visibility",
    subtitle: "Search & Performance",
    theme: "navy",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Cloud Infrastructure",
    title: "Vercel & Hosting",
    subtitle: "Fast Global Delivery",
    theme: "white",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Modernization",
    title: "Website Rebuilds",
    subtitle: "Fresh, Accessible UI",
    theme: "royal",
    image:
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Long-Term Care",
    title: "Ongoing Maintenance",
    subtitle: "Reliable Product Partner",
    theme: "ice",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Product Strategy",
    title: "User Research",
    subtitle: "Clarity Before Code",
    theme: "navy",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Visual Craft",
    title: "Graphic Design",
    subtitle: "Cohesive Brand Assets",
    theme: "white",
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Web Engineering",
    title: "Business Websites",
    subtitle: "Fast & Conversion-Ready",
    theme: "royal",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Type-Safe Code",
    title: "TypeScript Core",
    subtitle: "Predictable Releases",
    theme: "ice",
    image:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Interactive UI",
    title: "Prototyping",
    subtitle: "Figma Interactive Flows",
    theme: "navy",
    image:
      "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Full Stack",
    title: "End-to-End Delivery",
    subtitle: "Frontend to Database",
    theme: "white",
    image:
      "https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Mobile UX",
    title: "Responsive Touch UI",
    subtitle: "iOS & Android Parity",
    theme: "royal",
    image:
      "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Architecture",
    title: "Database Modeling",
    subtitle: "Clean Relational Schemas",
    theme: "ice",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Design Tokens",
    title: "Component Libraries",
    subtitle: "Reusable UI Foundations",
    theme: "navy",
    image:
      "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Digital Presence",
    title: "Digital Marketing",
    subtitle: "Targeted Brand Reach",
    theme: "white",
    image:
      "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Performance",
    title: "Core Web Vitals",
    subtitle: "Optimized Rendering",
    theme: "royal",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Web Standards",
    title: "Modern JavaScript",
    subtitle: "Clean Modular Logic",
    theme: "ice",
    image:
      "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Infrastructure",
    title: "Domain & SSL Setup",
    subtitle: "Secure Production Launch",
    theme: "navy",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Design Thinking",
    title: "Thoughtful UX",
    subtitle: "Human-Centered Flows",
    theme: "white",
    image:
      "https://images.unsplash.com/photo-1587440871875-191322ee64b0?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Engineering",
    title: "Purposeful Builds",
    subtitle: "Practical & Reliable",
    theme: "royal",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
  },
  {
    eyebrow: "Registered · 2023",
    title: "NEXOV Solutions",
    subtitle: "Erode, India · nexov.in",
    theme: "ice",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
  },
];

const NEXOV_HEADLINE: HaloArchWord[][] = [
  [
    { text: "From intuitive " },
    { text: "UI/UX interfaces", underline: true, href: "#services" },
    { text: " to scalable " },
    { text: "digital products", underline: true, href: "#work" },
    { text: "," },
  ],
  [
    { text: "NEXOV turns ideas into " },
    { text: "modern experiences", underline: true, href: "#about" },
    { text: " — " },
    { text: "start a project", underline: true, href: "#contact" },
    { text: "." },
  ],
];

const NEXOV_STATS: HaloArchStat[] = [
  { value: 5, label: "Service Pillars" },
  { value: 13, suffix: "+", label: "Technologies" },
  { value: 2023, label: "Registered" },
];

export default function NexovHaloHero() {
  return (
    <HaloArchHero
      id="home"
      height="100svh"
      name="NEXOV"
      nameSuffix=""
      brandBadge={
        <a
          href="#home"
          aria-label="NEXOV Home"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#080840",
            borderRadius: "10px",
            padding: "6px 14px",
            textDecoration: "none",
          }}
        >
          <Image
            src="/images/nexov-logo-transparent.png"
            alt="NEXOV Logo"
            width={104}
            height={20}
            priority
            style={{ objectFit: "contain" }}
          />
        </a>
      }
      cardSpecs={NEXOV_ARCH_CARDS}
      links={[...NAV_LINKS]}
      cta={{ label: "Start a Project", href: "#contact" }}
      headline={NEXOV_HEADLINE}
      stats={NEXOV_STATS}
      loadingLabel="Digital Product Studio"
    />
  );
}
