"use client";

import React, { useState, useEffect } from "react";
import { motion, Variants } from "framer-motion";
import {
  SiFlutter,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiSwift,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { OfficialFigmaLogo } from "./BrandLogos";

const dropBounceVariants: Variants = {
  hidden: { y: -800, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: i * 0.12,
      type: "spring",
      bounce: 0.35,
      duration: 1.6,
    },
  }),
};

const techSpheres = [
  {
    id: "61",
    name: "Next.js",
    sub: "Web Framework",
    backText: '"Fast, scalable web applications and modern UI systems."',
    fontSize: "22px",
    renderLogo: (s: number) => <SiNextdotjs size={s} color="#000000" />,
  },
  {
    id: "62",
    name: "Flutter",
    sub: "Mobile Apps",
    backText: '"Cross-platform mobile apps crafted for iOS and Android."',
    fontSize: "22px",
    renderLogo: (s: number) => <SiFlutter size={s} color="#02569B" />,
  },
  {
    id: "63",
    name: "React",
    sub: "UI & React Native",
    backText: '"Component-driven web and native mobile interfaces."',
    fontSize: "18px",
    renderLogo: (s: number) => <SiReact size={s} color="#00B4D8" />,
  },
  {
    id: "64",
    name: "TypeScript",
    sub: "Type-Safe JS",
    backText: '"Type-safe engineering for reliable digital products."',
    fontSize: "15px",
    renderLogo: (s: number) => <SiTypescript size={s} color="#3178C6" />,
  },
  {
    id: "65",
    name: "Node.js",
    sub: "Backend & APIs",
    backText: '"Clean REST APIs and scalable server-side logic."',
    fontSize: "15px",
    renderLogo: (s: number) => <SiNodedotjs size={s} color="#339933" />,
  },
  {
    id: "66",
    name: "PostgreSQL",
    sub: "Database",
    backText: '"Structured relational databases built for scale."',
    fontSize: "15px",
    renderLogo: (s: number) => <SiPostgresql size={s} color="#4169E1" />,
  },
  {
    id: "70",
    name: "Prisma",
    sub: "Data Layer",
    backText: '"Modern ORM & clean database integrations."',
    fontSize: "13px",
    renderLogo: (s: number) => <SiPrisma size={s} color="#0C344B" />,
  },
  {
    id: "67",
    name: "Figma",
    sub: "UI/UX Design",
    backText: '"User flows, wireframes, and interactive prototypes."',
    fontSize: "15px",
    renderLogo: (s: number) => <OfficialFigmaLogo size={s} />,
  },
  {
    id: "68",
    name: "Tailwind CSS",
    sub: "Design Tokens",
    backText: '"Consistent, responsive styling across every screen."',
    fontSize: "14px",
    renderLogo: (s: number) => <SiTailwindcss size={s} color="#06B6D4" />,
  },
  {
    id: "69",
    name: "Vercel & Swift",
    sub: "Cloud",
    backText: '"Edge deployment & native Apple builds."',
    fontSize: "12px",
    renderLogo: (s: number) => (
      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
        <SiVercel size={s * 0.85} color="#000000" />
        <SiSwift size={s * 0.85} color="#F05138" />
      </span>
    ),
  },
];

export default function TechShowcaseNexov() {
  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) {
        const availableWidth = window.innerWidth - 160;
        let newScale = availableWidth / 1440;
        const availableHeight = window.innerHeight;
        const heightScale = availableHeight / 874;
        newScale = Math.min(newScale, heightScale);
        setScale(newScale);
      } else {
        setScale(1);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section>
      <style>{`
        .nexov-tech-section-wrapper {
          width: 100%;
          height: 100vh;
          background: #EDFAFF;
          border-bottom: 1px solid #D0E6F8;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
          font-family: var(--font-ui);
        }

        .nexov-tech-container {
          width: 1440px;
          height: 874px;
          position: relative;
          transform-origin: center center;
          flex-shrink: 0;
        }

        .nexov-tech-header {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 0px;
          gap: 18px;
          position: absolute;
          width: 844px;
          left: calc(50% - 422px);
          top: 64px;
          z-index: 20;
        }

        .nexov-tech-tag {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 8px;
        }

        .nexov-tech-tag-text {
          font-weight: 500;
          font-size: 15px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #080840;
        }

        .nexov-tech-title-container {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 14px;
          width: 100%;
        }

        .nexov-tech-title {
          font-family: var(--font-display);
          font-weight: 400;
          font-size: 64px;
          line-height: 76px;
          text-align: center;
          letter-spacing: -0.02em;
          color: #080840;
          margin: 0;
        }

        .nexov-tech-subtitle {
          font-weight: 400;
          font-size: 16px;
          line-height: 26px;
          text-align: center;
          color: #343B5B;
          max-width: 600px;
          margin: 0;
        }

        .nexov-sphere-wrapper {
          position: absolute;
          perspective: 1000px;
        }

        .nexov-flip-inner {
          width: 100%;
          height: 100%;
          position: relative;
          transition: transform 0.6s cubic-bezier(0.4, 0.2, 0.2, 1);
          transform-style: preserve-3d;
          border-radius: 50%;
          cursor: pointer;
        }

        .nexov-flip-front, .nexov-flip-back {
          width: 100%;
          height: 100%;
          position: absolute;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          border-radius: 50%;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 18px;
          text-align: center;
          box-sizing: border-box;
          border: 1.5px solid #D0E6F8;
          box-shadow: 0 14px 34px rgba(8, 8, 64, 0.08);
        }

        .nexov-flip-front {
          background-color: #FFFFFF;
          color: #080840;
        }

        .nexov-flip-back {
          background-color: #080840;
          color: #EDFAFF;
          border-color: #3A70C8;
          transform: rotateY(180deg);
          font-family: var(--font-display);
          font-style: italic;
        }

        .nexov-sphere-61 { width: 341.63px; height: 341.63px; left: 384.57px; top: 398.64px; }
        .nexov-sphere-62 { width: 374.08px; height: 374.08px; left: 1065.92px; top: 419.63px; }
        .nexov-sphere-63 { width: 243.34px; height: 243.34px; left: 714.75px; top: 550.37px; }
        .nexov-sphere-64 { width: 188.95px; height: 188.95px; left: 890.34px; top: 417.72px; }
        .nexov-sphere-65 { width: 190.85px; height: 190.85px; left: 706.16px; top: 343.29px; }
        .nexov-sphere-66 { width: 190.85px; height: 190.85px; left: 0px; top: 322.29px; }
        .nexov-sphere-70 { width: 148.87px; height: 148.87px; left: 0px; top: 526.51px; }
        .nexov-sphere-67 { width: 190.85px; height: 190.85px; left: 186.08px; top: 405.32px; }
        .nexov-sphere-68 { width: 165.09px; height: 165.09px; left: 243px; top: 609px; }
        .nexov-sphere-69 { width: 104.97px; height: 104.97px; left: 146.96px; top: 578.99px; }
      `}</style>

      {isMobile ? (
        <div
          style={{
            width: "100%",
            backgroundColor: "#EDFAFF",
            borderBottom: "1px solid #D0E6F8",
            padding: "64px 20px",
            boxSizing: "border-box",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "18px",
              marginBottom: "40px",
            }}
          >
            <div className="nexov-tech-tag">
              <div className="nexov-tech-tag-text">Technology</div>
            </div>
            <h2
              className="nexov-tech-title"
              style={{ width: "100%", fontSize: "38px", lineHeight: "46px" }}
            >
              Powered by Modern Technology.
            </h2>
            <p
              className="nexov-tech-subtitle"
              style={{ width: "100%", maxWidth: "100%" }}
            >
              Next.js, React, TypeScript, Tailwind CSS, Node.js, PostgreSQL,
              Prisma, React Native, Flutter, Swift, Figma and Vercel.
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "16px",
              width: "100%",
            }}
          >
            {techSpheres.map((sp, index) => (
              <motion.div
                key={sp.id}
                custom={index}
                variants={dropBounceVariants}
                style={{
                  width: "100%",
                  aspectRatio: "1/1",
                  perspective: "1000px",
                }}
              >
                <motion.div
                  className="nexov-flip-inner"
                  whileHover={{ rotateY: 180 }}
                >
                  <div className="nexov-flip-front">
                    {sp.renderLogo(32)}
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: "15px",
                        marginTop: "10px",
                        color: "#080840",
                      }}
                    >
                      {sp.name}
                    </span>
                    <span style={{ fontSize: "11px", color: "#343B5B" }}>
                      {sp.sub}
                    </span>
                  </div>
                  <div className="nexov-flip-back" style={{ fontSize: "13px" }}>
                    <p style={{ margin: 0 }}>{sp.backText}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      ) : (
        <div className="nexov-tech-section-wrapper">
          <div
            className="nexov-tech-container"
            style={{ transform: `scale(${scale})` }}
          >
            <div className="nexov-tech-header">
              <div className="nexov-tech-tag">
                <div className="nexov-tech-tag-text">Technology</div>
              </div>
              <div className="nexov-tech-title-container">
                <motion.h2
                  className="nexov-tech-title"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.5 }}
                  variants={{
                    visible: { transition: { staggerChildren: 0.05 } },
                    hidden: {},
                  }}
                >
                  {"Powered by Modern Technology."
                    .split(" ")
                    .map((word, i, arr) => (
                      <React.Fragment key={i}>
                        <span className="nexov-word-mask">
                          <motion.span
                            variants={{
                              hidden: { y: "115%", opacity: 0 },
                              visible: {
                                y: 0,
                                opacity: 1,
                                transition: {
                                  duration: 0.6,
                                  ease: [0.22, 1, 0.36, 1],
                                },
                              },
                            }}
                          >
                            {word}
                          </motion.span>
                        </span>
                        {i < arr.length - 1 && " "}
                      </React.Fragment>
                    ))}
                </motion.h2>
                <motion.p
                  className="nexov-tech-subtitle"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  Next.js, React, TypeScript, JavaScript, Tailwind CSS, Node.js,
                  PostgreSQL, Prisma, React Native, Flutter, Swift, Figma and
                  Vercel.
                </motion.p>
              </div>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.1 }}
              style={{
                width: "100%",
                height: "100%",
                position: "absolute",
                top: 0,
                left: 0,
                pointerEvents: "none",
              }}
            >
              {techSpheres.map((sp, index) => {
                const isLarge = sp.id === "61" || sp.id === "62";
                const isSmall = sp.id === "69" || sp.id === "70";
                const iconSize = isLarge ? 56 : isSmall ? 24 : 38;
                return (
                  <motion.div
                    key={sp.id}
                    custom={index}
                    variants={dropBounceVariants}
                    className={`nexov-sphere-wrapper nexov-sphere-${sp.id}`}
                    style={{ pointerEvents: "auto" }}
                  >
                    <motion.div
                      className="nexov-flip-inner"
                      whileHover={{ rotateY: 180 }}
                    >
                      <div className="nexov-flip-front">
                        {sp.renderLogo(iconSize)}
                        <span
                          style={{
                            fontWeight: 700,
                            fontSize: isLarge ? "22px" : isSmall ? "12px" : "17px",
                            marginTop: isSmall ? "6px" : "12px",
                            lineHeight: 1.3,
                            color: "#080840",
                          }}
                        >
                          {sp.name}
                        </span>
                        {!isSmall && (
                          <span
                            style={{
                              fontSize: "13px",
                              color: "#343B5B",
                              marginTop: "4px",
                            }}
                          >
                            {sp.sub}
                          </span>
                        )}
                      </div>
                      <div
                        className="nexov-flip-back"
                        style={{ fontSize: sp.fontSize }}
                      >
                        <p style={{ margin: 0 }}>{sp.backText}</p>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      )}
    </section>
  );
}
