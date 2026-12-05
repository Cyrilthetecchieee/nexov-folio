"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CORE_NEXOV_STACK } from "./BrandLogos";

export default function AboutNexov() {
  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 1279;
      setIsMobile(mobile);
      if (mobile) {
        setScale(1);
      } else {
        const screenWidth = window.innerWidth;
        const baseWidth = 1600;
        let newScale = screenWidth / baseWidth;
        if (newScale > 1.2) newScale = 1.2;
        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section
      id="about"
      style={
        isMobile
          ? {
              ...styles.fullWidthWrapper,
              height: "auto",
              minHeight: "100dvh",
              paddingBottom: "0",
            }
          : {
              ...styles.fullWidthWrapper,
              height: `${889 * scale}px`,
              minHeight: "100vh",
            }
      }
    >
      <div
        style={
          isMobile
            ? {
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }
            : { ...styles.container, transform: `scale(${scale})` }
        }
      >
        {/* Top Technology Bar (Replacing Growlio sample brand logos with verified NEXOV stack) */}
        <div
          style={
            isMobile
              ? {
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "20px",
                  width: "100%",
                  padding: "20px",
                  boxSizing: "border-box",
                  marginTop: "12px",
                }
              : styles.logosRow
          }
        >
          {CORE_NEXOV_STACK.slice(0, 7).map((tech) => (
            <div
              key={tech.id}
              style={{ display: "flex", alignItems: "center", gap: "10px" }}
            >
              <span
                style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "8px",
                  backgroundColor: "#FFFFFF",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 8px rgba(8, 8, 64, 0.14)",
                  flexShrink: 0,
                }}
              >
                {tech.render(18)}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-ui)",
                  fontWeight: 600,
                  fontSize: "18px",
                  color: "#FFFFFF",
                  letterSpacing: "-0.3px",
                  whiteSpace: "nowrap",
                }}
              >
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        {/* Dark Midnight Navy Section */}
        <div
          style={
            isMobile
              ? {
                  width: "100%",
                  backgroundColor: "#080840",
                  borderRadius: "40px 40px 0px 0px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "44px 20px",
                  boxSizing: "border-box",
                  marginTop: "16px",
                }
              : styles.darkSection
          }
        >
          {/* Top Info Row */}
          <div
            style={
              isMobile
                ? {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "32px",
                    width: "100%",
                  }
                : styles.infoRow
            }
          >
            <div
              style={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                alignItems: "center",
                gap: "30px",
                width: isMobile ? "100%" : "auto",
              }}
            >
              <motion.p
                style={
                  isMobile
                    ? { ...styles.infoTextLeft, width: "100%", textAlign: "center" }
                    : styles.infoTextLeft
                }
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6 }}
              >
                NEXOV is a digital development company bringing together design,
                technology, and innovation to create meaningful digital
                experiences.
              </motion.p>

              {/* Design-driven thinking visual tile (162x162) */}
              <div
                style={
                  isMobile
                    ? { ...styles.teamTile, width: "100%", height: "200px" }
                    : styles.teamTile
                }
              >
                <Image
                  src="/images/about-design-driven.jpg"
                  alt="Design-Driven Thinking at NEXOV"
                  fill
                  sizes="(max-width: 768px) 100vw, 162px"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
                <div style={styles.tileOverlay} />
                <div style={styles.tileContent}>
                  <span style={styles.tileLabel}>Design-Driven Thinking</span>
                  <span style={styles.tileSub}>User-Focused Experiences</span>
                </div>
              </div>
            </div>

            <h2
              className="font-editorial"
              style={
                isMobile
                  ? { ...styles.aboutUsHeading, width: "auto" }
                  : styles.aboutUsHeading
              }
            >
              Who We Are
            </h2>

            <div
              style={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                alignItems: "center",
                gap: "30px",
                width: isMobile ? "100%" : "auto",
              }}
            >
              {/* Engineering visual tile (162x162) */}
              <div
                style={
                  isMobile
                    ? { ...styles.teamTile, width: "100%", height: "200px" }
                    : styles.teamTile
                }
              >
                <Image
                  src="/images/about-modern-practices.jpg"
                  alt="Modern Practices at NEXOV"
                  fill
                  sizes="(max-width: 768px) 100vw, 162px"
                  style={{ objectFit: "cover", objectPosition: "center" }}
                />
                <div style={styles.tileOverlay} />
                <div style={styles.tileContent}>
                  <span style={styles.tileLabel}>Modern Practices</span>
                  <span style={styles.tileSub}>Scalable Digital Solutions</span>
                </div>
              </div>

              <motion.p
                style={
                  isMobile
                    ? { ...styles.infoTextRight, width: "100%", textAlign: "center" }
                    : styles.infoTextRight
                }
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6 }}
              >
                From branding and user experience to web and mobile application
                development, we help ambitious businesses transform ideas into
                practical digital solutions.
              </motion.p>
            </div>
          </div>

          {/* Main Statement */}
          <div
            style={
              isMobile
                ? {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "30px",
                    width: "100%",
                    marginTop: "40px",
                  }
                : styles.statementWrapper
            }
          >
            <motion.h2
              className="font-editorial"
              style={
                isMobile
                  ? {
                      ...styles.mainStatement,
                      width: "100%",
                      fontSize: "38px",
                      lineHeight: "46px",
                    }
                  : styles.mainStatement
              }
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
              variants={{
                visible: { transition: { staggerChildren: 0.05 } },
                hidden: {},
              }}
            >
              {"A Creative Mindset. An Engineering Approach."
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

            <a href="#contact" style={styles.ctaButtonWrapper}>
              <div style={styles.ctaIconCircle}>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 5L13 12L6 19"
                    stroke="#080840"
                    strokeWidth="2.5"
                    strokeLinecap="square"
                    strokeDasharray="4 5"
                  />
                  <path
                    d="M13 5L20 12L13 19"
                    stroke="#080840"
                    strokeWidth="2.5"
                    strokeLinecap="square"
                    strokeDasharray="4 5"
                  />
                </svg>
              </div>
              <div style={styles.ctaTextPill}>
                <span className="font-editorial" style={styles.ctaText}>
                  Start a Project
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  fullWidthWrapper: {
    width: "100%",
    backgroundColor: "#3A70C8",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  container: {
    width: "1600px",
    height: "889px",
    position: "relative",
    transformOrigin: "center center",
    flexShrink: 0,
  },
  logosRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: "42px",
    position: "absolute",
    width: "1280px",
    left: "50%",
    transform: "translateX(-50%)",
    top: "48px",
  },
  darkSection: {
    position: "absolute",
    width: "1600px",
    height: "756px",
    left: "0px",
    top: "133px",
    backgroundColor: "#080840",
    borderRadius: "60px 60px 0px 0px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  infoRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: "0px",
    gap: "56px",
    width: "1405px",
    height: "162px",
    marginTop: "80px",
  },
  infoTextLeft: {
    width: "350px",
    fontFamily: "var(--font-ui)",
    fontWeight: 500,
    fontSize: "16px",
    lineHeight: "150%",
    color: "#EDFAFF",
    margin: 0,
    textAlign: "left",
  },
  infoTextRight: {
    width: "350px",
    fontFamily: "var(--font-ui)",
    fontWeight: 500,
    fontSize: "16px",
    lineHeight: "150%",
    color: "#EDFAFF",
    margin: 0,
    textAlign: "right",
  },
  teamTile: {
    position: "relative",
    width: "162px",
    height: "162px",
    borderRadius: "16px",
    backgroundColor: "rgba(58, 112, 200, 0.22)",
    border: "1px solid rgba(208, 230, 248, 0.28)",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: "12px",
    boxSizing: "border-box",
    textAlign: "center",
    flexShrink: 0,
  },
  tileOverlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(180deg, rgba(8, 8, 64, 0.08) 35%, rgba(8, 8, 64, 0.88) 100%)",
    zIndex: 1,
    pointerEvents: "none",
  },
  tileContent: {
    position: "relative",
    zIndex: 2,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "2px",
  },
  tileLabel: {
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: "13px",
    color: "#FFFFFF",
    lineHeight: 1.25,
  },
  tileSub: {
    fontFamily: "var(--font-ui)",
    fontWeight: 400,
    fontSize: "11px",
    color: "#D0E6F8",
    lineHeight: 1.25,
  },
  aboutUsHeading: {
    fontWeight: 400,
    fontSize: "38px",
    color: "#FFFFFF",
    textAlign: "center",
    margin: 0,
    width: "180px",
    flexShrink: 0,
  },
  statementWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "44px",
    width: "1320px",
    marginTop: "58px",
  },
  mainStatement: {
    fontWeight: 400,
    fontSize: "82px",
    lineHeight: "96px",
    textAlign: "center",
    letterSpacing: "-0.02em",
    color: "#FFFFFF",
    margin: 0,
    width: "1320px",
  },
  ctaButtonWrapper: {
    boxSizing: "border-box",
    display: "inline-flex",
    flexDirection: "row",
    alignItems: "center",
    padding: "4px",
    gap: "4px",
    border: "1.5px solid #FFFFFF",
    borderRadius: "999px",
    cursor: "pointer",
    backgroundColor: "transparent",
    textDecoration: "none",
  },
  ctaIconCircle: {
    width: "46px",
    height: "46px",
    backgroundColor: "#FFFFFF",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  ctaTextPill: {
    height: "46px",
    padding: "0 22px",
    backgroundColor: "#FFFFFF",
    borderRadius: "100px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: {
    fontWeight: 700,
    fontSize: "17px",
    color: "#080840",
  },
};
