"use client";

import React from "react";
import {
  SiAndroid,
  SiApple,
  SiCloudflare,
  SiCss,
  SiDocker,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReact,
  SiRedux,
  SiStripe,
  SiSupabase,
  SiSwift,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";

/** Official 5-color Figma mark */
export function OfficialFigmaLogo({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 38 57"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Figma"
    >
      <path
        d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z"
        fill="#1ABCFE"
      />
      <path
        d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z"
        fill="#0ACF83"
      />
      <path
        d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z"
        fill="#FF7262"
      />
      <path
        d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z"
        fill="#F24E1E"
      />
      <path
        d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z"
        fill="#A259FF"
      />
    </svg>
  );
}

export interface BrandLogoItem {
  id: string;
  name: string;
  render: (size?: number) => React.ReactNode;
}

/**
 * 27 unique, non-duplicated real official brand logos for the Hero curved ribbon.
 * Every single slot has a distinct brand mark — zero repeats.
 */
export const HERO_RIBBON_LOGOS: BrandLogoItem[] = [
  { id: "nextjs", name: "Next.js", render: (s = 36) => <SiNextdotjs size={s} color="#000000" /> },
  { id: "react", name: "React", render: (s = 36) => <SiReact size={s} color="#00B4D8" /> },
  { id: "typescript", name: "TypeScript", render: (s = 34) => <SiTypescript size={s} color="#3178C6" /> },
  {
    id: "javascript",
    name: "JavaScript",
    render: (s = 34) => (
      <span
        style={{
          display: "inline-flex",
          backgroundColor: "#000000",
          borderRadius: "6px",
          lineHeight: 0,
        }}
      >
        <SiJavascript size={s} color="#F7DF1E" />
      </span>
    ),
  },
  { id: "tailwind", name: "Tailwind CSS", render: (s = 36) => <SiTailwindcss size={s} color="#06B6D4" /> },
  { id: "nodejs", name: "Node.js", render: (s = 36) => <SiNodedotjs size={s} color="#339933" /> },
  { id: "postgresql", name: "PostgreSQL", render: (s = 36) => <SiPostgresql size={s} color="#4169E1" /> },
  { id: "prisma", name: "Prisma", render: (s = 34) => <SiPrisma size={s} color="#0C344B" /> },
  { id: "flutter", name: "Flutter", render: (s = 34) => <SiFlutter size={s} color="#02569B" /> },
  { id: "swift", name: "Swift", render: (s = 34) => <SiSwift size={s} color="#F05138" /> },
  { id: "figma", name: "Figma", render: (s = 34) => <OfficialFigmaLogo size={s} /> },
  { id: "vercel", name: "Vercel", render: (s = 32) => <SiVercel size={s} color="#000000" /> },
  { id: "github", name: "GitHub", render: (s = 36) => <SiGithub size={s} color="#181717" /> },
  { id: "docker", name: "Docker", render: (s = 38) => <SiDocker size={s} color="#2496ED" /> },
  { id: "firebase", name: "Firebase", render: (s = 36) => <SiFirebase size={s} color="#FFCA28" /> },
  { id: "mongodb", name: "MongoDB", render: (s = 36) => <SiMongodb size={s} color="#47A248" /> },
  { id: "graphql", name: "GraphQL", render: (s = 36) => <SiGraphql size={s} color="#E10098" /> },
  { id: "supabase", name: "Supabase", render: (s = 34) => <SiSupabase size={s} color="#3ECF8E" /> },
  { id: "stripe", name: "Stripe", render: (s = 34) => <SiStripe size={s} color="#635BFF" /> },
  { id: "vite", name: "Vite", render: (s = 34) => <SiVite size={s} color="#646CFF" /> },
  { id: "redux", name: "Redux", render: (s = 34) => <SiRedux size={s} color="#764ABC" /> },
  { id: "git", name: "Git", render: (s = 36) => <SiGit size={s} color="#F05032" /> },
  { id: "postman", name: "Postman", render: (s = 36) => <SiPostman size={s} color="#FF6C37" /> },
  { id: "html5", name: "HTML5", render: (s = 34) => <SiHtml5 size={s} color="#E34F26" /> },
  { id: "android", name: "Android", render: (s = 36) => <SiAndroid size={s} color="#3DDC84" /> },
  { id: "apple", name: "iOS / Apple", render: (s = 36) => <SiApple size={s} color="#000000" /> },
  { id: "cloudflare", name: "Cloudflare", render: (s = 38) => <SiCloudflare size={s} color="#F38020" /> },
];

/**
 * Verified 13 NEXOV Core Stack logos with official brand icons.
 */
export const CORE_NEXOV_STACK: BrandLogoItem[] = [
  { id: "nextjs", name: "Next.js 15", render: (s = 22) => <SiNextdotjs size={s} color="#000000" /> },
  { id: "react", name: "React", render: (s = 22) => <SiReact size={s} color="#00B4D8" /> },
  { id: "typescript", name: "TypeScript", render: (s = 20) => <SiTypescript size={s} color="#3178C6" /> },
  { id: "html", name: "HTML", render: (s = 20) => <SiHtml5 size={s} color="#E34F26" /> },
  { id: "css", name: "CSS", render: (s = 20) => <SiCss size={s} color="#1572B6" /> },
  {
    id: "javascript",
    name: "JavaScript",
    render: (s = 20) => (
      <span style={{ display: "inline-flex", backgroundColor: "#000000", borderRadius: "4px", lineHeight: 0 }}>
        <SiJavascript size={s} color="#F7DF1E" />
      </span>
    ),
  },
  { id: "tailwind", name: "Tailwind CSS", render: (s = 22) => <SiTailwindcss size={s} color="#06B6D4" /> },
  { id: "nodejs", name: "Node.js", render: (s = 22) => <SiNodedotjs size={s} color="#339933" /> },
  { id: "postgresql", name: "PostgreSQL", render: (s = 22) => <SiPostgresql size={s} color="#4169E1" /> },
  { id: "prisma", name: "Prisma", render: (s = 20) => <SiPrisma size={s} color="#0C344B" /> },
  { id: "reactnative", name: "React Native", render: (s = 22) => <SiReact size={s} color="#087EA4" /> },
  { id: "flutter", name: "Flutter", render: (s = 20) => <SiFlutter size={s} color="#02569B" /> },
  { id: "swift", name: "Swift", render: (s = 20) => <SiSwift size={s} color="#F05138" /> },
  { id: "figma", name: "Figma", render: (s = 20) => <OfficialFigmaLogo size={s} /> },
  { id: "vercel", name: "Vercel", render: (s = 19) => <SiVercel size={s} color="#000000" /> },
];
