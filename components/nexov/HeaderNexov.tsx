"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { NAV_LINKS, NEXOV_INFO } from "@/lib/nexov-data";
import { HERO_RIBBON_LOGOS } from "./BrandLogos";

const curvedPositions = [
  { rotate: "12.56deg", left: "-285px", top: "551px" },
  { rotate: "12.56deg", left: "-202px", top: "575px" },
  { rotate: "12.56deg", left: "-119px", top: "599px" },
  { rotate: "12.56deg", left: "-36px", top: "623px" },
  { rotate: "3.6deg", left: "47px", top: "647px" },
  { rotate: "1.56deg", left: "134px", top: "662px" },
  { rotate: "0deg", left: "220px", top: "665px" },
  { rotate: "0.09deg", left: "307px", top: "662px" },
  { rotate: "-9.48deg", left: "387px", top: "644px" },
  { rotate: "-14.55deg", left: "470px", top: "619px" },
  { rotate: "-21.55deg", left: "548px", top: "589px" },
  { rotate: "-26.7deg", left: "626px", top: "548px" },
  { rotate: "-35.98deg", left: "694px", top: "502px" },
  { rotate: "-37.93deg", left: "764px", top: "449px" },
  { rotate: "-37.93deg", left: "832px", top: "397px" },
  { rotate: "-37.93deg", left: "900px", top: "345px" },
  { rotate: "-36.97deg", left: "966px", top: "296px" },
  { rotate: "-36.43deg", left: "1035px", top: "249px" },
  { rotate: "-10.98deg", left: "1125px", top: "220px" },
  { rotate: "2.44deg", left: "1234px", top: "225px" },
  { rotate: "5.94deg", left: "1313px", top: "228px" },
  { rotate: "12deg", left: "1396px", top: "236px" },
  { rotate: "15.54deg", left: "1474px", top: "259px" },
  { rotate: "15.2deg", left: "1550px", top: "284px" },
  { rotate: "15.2deg", left: "1626px", top: "309px" },
  { rotate: "15.2deg", left: "1702px", top: "334px" },
  { rotate: "15.2deg", left: "1778px", top: "359px" },
];

const curvedBrandTiles = curvedPositions.map((pos, idx) => ({
  ...pos,
  brand: HERO_RIBBON_LOGOS[idx],
}));

const getSequence = <T,>(arr: T[], sIdx: number): T[] => {
  const seq: T[] = [];
  for (let i = 0; i <= arr.length; i++) {
    seq.push(arr[(sIdx + i) % arr.length]);
  }
  return seq;
};

export default function HeaderNexov() {
  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);

      if (mobile) {
        setScale(1);
      } else {
        const availableWidth = window.innerWidth - 160;
        let newScale = availableWidth / 1440;
        const availableHeight = window.innerHeight;
        const heightScale = availableHeight / 805;
        newScale = Math.min(newScale, heightScale);
        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      id="home"
      style={
        isMobile
          ? {
              ...styles.fullWidthWrapper,
              height: "auto",
              minHeight: "100vh",
              padding: "20px",
              boxSizing: "border-box",
              position: "relative",
            }
          : styles.fullWidthWrapper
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
        {/* Navigation Bar — Exact Growlio Baseline Alignment */}
        <div
          style={
            isMobile
              ? {
                  display: "flex",
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  padding: "20px",
                  justifyContent: "space-between",
                  alignItems: "center",
                  boxSizing: "border-box",
                  zIndex: 50,
                  backgroundColor: isMenuOpen ? "#EDFAFF" : "transparent",
                }
              : styles.navBar
          }
        >
          <a href="#home" aria-label="NEXOV Home" style={styles.logoGroup}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#080840",
                borderRadius: "10px",
                padding: "6px 14px",
              }}
            >
              <Image
                src="/images/nexov-logo-transparent.png"
                alt="NEXOV Logo"
                width={106}
                height={21}
                priority
                style={{ objectFit: "contain" }}
              />
            </span>
          </a>

          {!isMobile && (
            <div style={styles.menuGroup}>
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  style={styles.menuItem}
                  className="nav-item"
                >
                  <span className="nav-item-label" style={styles.menuText}>
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          )}

          {isMobile ? (
            <button
              type="button"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              style={{
                cursor: "pointer",
                padding: "8px",
                background: "transparent",
                border: "none",
              }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#080840"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
            </button>
          ) : (
            <a href="#contact" style={styles.startProject} className="nav-item">
              <div style={{ ...styles.menuDot, backgroundColor: "#080840" }} />
              <span className="nav-item-label" style={styles.startProjectText}>
                Start a Project
              </span>
              <div style={{ ...styles.menuDot, backgroundColor: "#080840" }} />
            </a>
          )}

          {/* Mobile Dropdown Menu */}
          {isMobile && isMenuOpen && (
            <div
              style={{
                position: "absolute",
                top: "72px",
                left: 0,
                width: "100%",
                backgroundColor: "#EDFAFF",
                display: "flex",
                flexDirection: "column",
                padding: "20px",
                gap: "24px",
                boxSizing: "border-box",
                borderBottom: "1px solid #D0E6F8",
                boxShadow: "0 10px 15px -3px rgba(8, 8, 64, 0.08)",
              }}
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    textDecoration: "none",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-ui)",
                      fontSize: "18px",
                      fontWeight: 500,
                      color: "#080840",
                    }}
                  >
                    {item.label}
                  </span>
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                style={{
                  ...styles.startProject,
                  alignSelf: "flex-start",
                  marginTop: "10px",
                }}
              >
                <div style={{ ...styles.menuDot, backgroundColor: "#080840" }} />
                <span style={styles.startProjectText}>Start a Project</span>
                <div style={{ ...styles.menuDot, backgroundColor: "#080840" }} />
              </a>
            </div>
          )}
        </div>

        {/* Hero Left Content — Cleanly Aligned Above Curved White Logo Ribbon */}
        <div
          style={
            isMobile
              ? {
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: "18px",
                  width: "100%",
                  paddingTop: "104px",
                  zIndex: 20,
                }
              : styles.heroContent
          }
        >
          <span
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              color: "#3A70C8",
              textTransform: "uppercase",
            }}
          >
            DIGITAL PRODUCT DEVELOPMENT STUDIO
          </span>

          <motion.h1
            className="font-editorial"
            style={
              isMobile
                ? {
                    fontWeight: 400,
                    fontSize: "44px",
                    lineHeight: "1.16",
                    color: "#080840",
                    margin: 0,
                  }
                : styles.heroTitle
            }
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={{
              visible: { transition: { staggerChildren: 0.08 } },
              hidden: {},
            }}
          >
            {"Ideas Into Digital Experiences.".split(" ").map((word, i, arr) => (
              <React.Fragment key={i}>
                <span className="nexov-word-mask">
                  <motion.span
                    variants={{
                      hidden: { y: "-115%", opacity: 0 },
                      visible: {
                        y: 0,
                        opacity: 1,
                        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                      },
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
                {i < arr.length - 1 && " "}
              </React.Fragment>
            ))}
          </motion.h1>

          <motion.p
            style={
              isMobile
                ? {
                    fontFamily: "var(--font-ui)",
                    fontWeight: 400,
                    fontSize: "16px",
                    lineHeight: "1.6",
                    color: "#343B5B",
                    margin: 0,
                  }
                : styles.heroSubtitle
            }
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={{
              visible: {
                transition: { staggerChildren: 0.02, delayChildren: 0.25 },
              },
              hidden: {},
            }}
          >
            {"From intuitive interfaces to powerful digital products, NEXOV transforms ideas into modern, scalable, and meaningful experiences."
              .split(" ")
              .map((word, i, arr) => (
                <React.Fragment key={i}>
                  <span className="nexov-word-mask">
                    <motion.span
                      variants={{
                        hidden: { y: "-115%", opacity: 0 },
                        visible: {
                          y: 0,
                          opacity: 1,
                          transition: {
                            duration: 0.5,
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
          </motion.p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: isMobile ? "center" : "flex-start",
              gap: "14px",
              marginTop: "4px",
            }}
          >
            <a href="#contact" style={styles.ctaWrapper}>
              <div style={styles.ctaIconCircle}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 5L13 12L6 19"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="square"
                    strokeDasharray="4 5"
                  />
                  <path
                    d="M13 5L20 12L13 19"
                    stroke="white"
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

            <a href="#work" style={styles.secondaryCta}>
              Explore Our Work
            </a>
          </div>
        </div>

        {/* 27 Unique Real Market Brand Logos on Pure White Rounded-Square Tiles Along Exact Curve */}
        {!isMobile && (
          <motion.div
            style={styles.iconsContainer}
            initial={{ y: 200, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {curvedBrandTiles.map((tile, idx) => {
              const N = curvedBrandTiles.length;
              const startIdx = idx + 1;

              const xSeq = getSequence(
                curvedBrandTiles.map((s) => parseInt(s.left, 10)),
                startIdx
              );
              const ySeq = getSequence(
                curvedBrandTiles.map((s) => parseInt(s.top, 10)),
                startIdx
              );
              const rotateSeq = getSequence(
                curvedBrandTiles.map((s) => s.rotate),
                startIdx
              );

              const segments = curvedBrandTiles.map((p1, i) => {
                if (i === N - 1) return 0.0001;
                const p2 = curvedBrandTiles[i + 1];
                const dx = parseInt(p2.left, 10) - parseInt(p1.left, 10);
                const dy = parseInt(p2.top, 10) - parseInt(p1.top, 10);
                return Math.sqrt(dx * dx + dy * dy);
              });

              const totalDistance = segments.reduce((sum, val) => sum + val, 0);
              const segmentTimes = segments.map((d) => d / totalDistance);

              const times = [0];
              let currentTime = 0;
              for (let i = 0; i < N; i++) {
                const currentSegmentIdx = (startIdx + i) % N;
                currentTime += segmentTimes[currentSegmentIdx];
                if (currentTime > 1) currentTime = 1;
                times.push(currentTime);
              }
              times[times.length - 1] = 1;

              return (
                <motion.div
                  key={tile.brand.id}
                  title={tile.brand.name}
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: "70.44px",
                    height: "70.44px",
                    borderRadius: "18px",
                    backgroundColor: "#FFFFFF",
                    border: "1px solid rgba(208, 230, 248, 0.9)",
                    boxShadow: "0 8px 22px rgba(8, 8, 64, 0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 10,
                    opacity: 1,
                  }}
                  animate={{ x: xSeq, y: ySeq, rotate: rotateSeq, opacity: 1 }}
                  transition={{
                    duration: 42,
                    repeat: Infinity,
                    ease: "linear",
                    times,
                  }}
                >
                  {tile.brand.render(36)}
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* Hero Right Showcase Container (zIndex: 15 so Curved White Logo Tiles Pass Cleanly Behind) */}
        <motion.div
          style={
            isMobile
              ? {
                  width: "100%",
                  height: "410px",
                  backgroundColor: "#080840",
                  borderRadius: "28px",
                  overflow: "hidden",
                  position: "relative",
                  marginTop: "28px",
                  padding: "24px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }
              : styles.heroImageContainer
          }
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            style={
              isMobile
                ? {
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: "6px 14px",
                    position: "absolute",
                    right: "16px",
                    top: "16px",
                    backgroundColor: "#FFFFFF",
                    borderRadius: "999px",
                    zIndex: 20,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  }
                : styles.viewsBadge
            }
          >
            <span style={styles.viewsText}>Est. {NEXOV_INFO.established}</span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
              padding: isMobile ? "0px" : "32px",
              boxSizing: "border-box",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                color: "#EDFAFF",
                fontSize: "13px",
                fontWeight: 500,
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  backgroundColor: "#00D9FF",
                }}
              />
              Design · Development · Digital Experiences
            </span>

            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "24px",
                padding: "24px",
                border: "1px solid #D0E6F8",
                boxShadow: "0 20px 40px rgba(8, 8, 64, 0.25)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "14px",
                }}
              >
                <div style={{ display: "flex", gap: "6px" }}>
                  <span
                    style={{
                      width: "9px",
                      height: "9px",
                      borderRadius: "50%",
                      backgroundColor: "#00D9FF",
                    }}
                  />
                  <span
                    style={{
                      width: "9px",
                      height: "9px",
                      borderRadius: "50%",
                      backgroundColor: "#0A52FF",
                    }}
                  />
                  <span
                    style={{
                      width: "9px",
                      height: "9px",
                      borderRadius: "50%",
                      backgroundColor: "#7135FF",
                    }}
                  />
                </div>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#3A70C8",
                  }}
                >
                  {NEXOV_INFO.location}
                </span>
              </div>

              <h2
                className="font-editorial"
                style={{
                  fontSize: isMobile ? "24px" : "30px",
                  lineHeight: 1.24,
                  color: "#080840",
                  margin: "0 0 10px 0",
                }}
              >
                {NEXOV_INFO.positioning}
              </h2>
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: 1.55,
                  color: "#343B5B",
                  margin: "0 0 18px 0",
                }}
              >
                {NEXOV_INFO.supporting}
              </p>

              <div
                style={{
                  height: "6px",
                  width: "100%",
                  borderRadius: "999px",
                  backgroundColor: "#EDFAFF",
                  overflow: "hidden",
                }}
              >
                <div
                  className="nexov-gradient-bar"
                  style={{ height: "100%", width: "78%", borderRadius: "999px" }}
                />
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
              }}
            >
              <div
                style={{
                  borderRadius: "16px",
                  backgroundColor: "rgba(237, 250, 255, 0.08)",
                  border: "1px solid rgba(208, 230, 248, 0.2)",
                  padding: "14px",
                }}
              >
                <p
                  style={{
                    fontSize: "11px",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: "#85ADE2",
                    margin: "0 0 4px 0",
                  }}
                >
                  Design
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#FFFFFF",
                    margin: 0,
                  }}
                >
                  UI/UX & Brand
                </p>
              </div>
              <div
                style={{
                  borderRadius: "16px",
                  backgroundColor: "rgba(237, 250, 255, 0.08)",
                  border: "1px solid rgba(208, 230, 248, 0.2)",
                  padding: "14px",
                }}
              >
                <p
                  style={{
                    fontSize: "11px",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: "#85ADE2",
                    margin: "0 0 4px 0",
                  }}
                >
                  Engineering
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#FFFFFF",
                    margin: 0,
                  }}
                >
                  Web & Mobile Apps
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
}

const styles: Record<string, React.CSSProperties> = {
  fullWidthWrapper: {
    width: "100%",
    height: "100vh",
    backgroundColor: "#EDFAFF",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    borderBottom: "1px solid #D0E6F8",
  },
  container: {
    width: "1440px",
    height: "805px",
    position: "relative",
    transformOrigin: "center center",
    flexShrink: 0,
  },
  navBar: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    position: "absolute",
    width: "100%",
    height: "36px",
    top: "28px",
    left: "0px",
    zIndex: 30,
  },
  logoGroup: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    textDecoration: "none",
    cursor: "pointer",
  },
  menuGroup: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "32px",
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
  },
  menuItem: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
    textDecoration: "none",
  },
  menuDot: {
    width: "6px",
    height: "6px",
    backgroundColor: "#080840",
    borderRadius: "1px",
  },
  menuText: {
    fontFamily: "var(--font-ui)",
    fontWeight: 500,
    fontSize: "16px",
    color: "#080840",
  },
  startProject: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
    textDecoration: "none",
  },
  startProjectText: {
    fontFamily: "var(--font-ui)",
    fontWeight: 500,
    fontSize: "16px",
    color: "#080840",
  },
  heroContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "20px",
    position: "absolute",
    width: "650px",
    left: "0px",
    top: "136px",
    zIndex: 20,
  },
  heroTitle: {
    width: "650px",
    fontStyle: "normal",
    fontWeight: 400,
    fontSize: "78px",
    lineHeight: "88px",
    letterSpacing: "-0.02em",
    color: "#080840",
    margin: 0,
  },
  heroSubtitle: {
    fontFamily: "var(--font-ui)",
    fontWeight: 400,
    fontSize: "17px",
    lineHeight: "1.6",
    color: "#343B5B",
    margin: 0,
    maxWidth: "540px",
  },
  ctaWrapper: {
    boxSizing: "border-box",
    display: "inline-flex",
    flexDirection: "row",
    alignItems: "center",
    padding: "6px",
    gap: "8px",
    border: "1.5px solid #080840",
    borderRadius: "100px",
    cursor: "pointer",
    textDecoration: "none",
  },
  ctaIconCircle: {
    width: "52px",
    height: "52px",
    backgroundColor: "#080840",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  ctaTextPill: {
    height: "52px",
    padding: "0 30px",
    backgroundColor: "#080840",
    borderRadius: "100px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: {
    fontWeight: 400,
    fontSize: "21px",
    color: "#FFFFFF",
    letterSpacing: "0.01em",
    whiteSpace: "nowrap",
  },
  secondaryCta: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: "66px",
    padding: "0 26px",
    borderRadius: "100px",
    backgroundColor: "#FFFFFF",
    border: "1.5px solid #080840",
    color: "#080840",
    fontFamily: "var(--font-ui)",
    fontWeight: 500,
    fontSize: "15px",
    textDecoration: "none",
    whiteSpace: "nowrap",
  },
  iconsContainer: {
    position: "absolute",
    width: "1600px",
    height: "805px",
    left: "-80px",
    top: "0px",
    pointerEvents: "none",
  },
  heroImageContainer: {
    position: "absolute",
    width: "480px",
    height: "680px",
    right: "0px",
    bottom: "0px",
    backgroundColor: "#080840",
    borderRadius: "40px 40px 0px 0px",
    zIndex: 15,
    boxShadow: "0 25px 60px rgba(8, 8, 64, 0.16)",
  },
  viewsBadge: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: "8px 20px",
    position: "absolute",
    right: "24px",
    top: "24px",
    backgroundColor: "#FFFFFF",
    borderRadius: "999px",
    zIndex: 20,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  },
  viewsText: {
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: "14px",
    color: "#080840",
  },
};
