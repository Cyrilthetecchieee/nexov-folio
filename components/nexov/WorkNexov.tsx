"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Fingerprint,
  Globe,
  Layers,
  LayoutDashboard,
  ShoppingBag,
  Smartphone,
  Store,
  Wallet,
} from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/lib/nexov-data";
import { CORE_NEXOV_STACK } from "./BrandLogos";

const projectIcons = {
  designflow: LayoutDashboard,
  shopnexov: ShoppingBag,
  fittrack: Smartphone,
  lumina: Layers,
  "nexov-site": Globe,
  payease: Wallet,
  stylevault: Store,
  zenith: Fingerprint,
} as const;

export default function WorkNexov() {
  const [scale, setScale] = useState(1);
  const [activeStudyIndex, setActiveStudyIndex] = useState(0);

  const navRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      const mobile = width <= 1279;
      setIsMobile(mobile);
      setIsTablet(width > 767 && width <= 1279);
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

  const activeData = PORTFOLIO_PROJECTS[activeStudyIndex];
  const ActiveIcon = projectIcons[activeData.id as keyof typeof projectIcons];

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!navRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - navRef.current.offsetLeft);
    setScrollLeft(navRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !navRef.current) return;
    e.preventDefault();
    const x = e.pageX - navRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    navRef.current.scrollLeft = scrollLeft - walk;
  };

  const renderTechMarquee = () => (
    <>
      {CORE_NEXOV_STACK.map((tech) => (
        <div
          key={tech.id}
          style={{ display: "flex", alignItems: "center", gap: "10px" }}
        >
          <span
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "9px",
              backgroundColor: "#FFFFFF",
              border: "1px solid #D0E6F8",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {tech.render(20)}
          </span>
          <span
            style={{
              fontFamily: "var(--font-ui)",
              fontWeight: 600,
              fontSize: "17px",
              color: "#080840",
              whiteSpace: "nowrap",
            }}
          >
            {tech.name}
          </span>
        </div>
      ))}
    </>
  );

  if (isMobile) {
    return (
      <section
        id="work"
        style={{
          width: "100%",
          backgroundColor: "#FFFFFF",
          padding: isTablet ? "80px 32px" : "64px 16px",
          boxSizing: "border-box",
          borderBottom: "1px solid #D0E6F8",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "18px",
            marginBottom: "36px",
          }}
        >
          <div style={styles.pillRow}>
            <span style={styles.pillText}>OUR WORK</span>
          </div>
          <h2
            className="font-editorial"
            style={{
              ...styles.mainTitle,
              width: "100%",
              fontSize: isTablet ? "52px" : "clamp(32px, 8vw, 38px)",
              lineHeight: 1.16,
            }}
          >
            Ideas We&apos;ve Brought to Life.
          </h2>
          <p style={{ ...styles.subTitle, width: "100%", textAlign: "center" }}>
            A selection of digital experiences, applications, and creative
            solutions developed to solve real-world challenges.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            ref={navRef}
            style={{
              ...styles.navBar,
              width: "100%",
              padding: "10px 14px",
              height: "auto",
              cursor: isDragging ? "grabbing" : "grab",
              touchAction: "pan-x",
            }}
            className="hide-scrollbar"
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
          >
            {PORTFOLIO_PROJECTS.map((pill, index) => {
              const isActive = index === activeStudyIndex;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setActiveStudyIndex(index)}
                  style={{
                    ...styles.navPill,
                    border: "none",
                    backgroundColor: isActive ? "#080840" : "#FFFFFF",
                    color: isActive ? "#FFFFFF" : "#080840",
                    fontSize: "16px",
                    padding: "10px 16px",
                    flexShrink: 0,
                  }}
                >
                  {pill.name}
                </button>
              );
            })}
          </div>

          <div
            style={{
              width: "100%",
              backgroundColor: "#F5FBFE",
              border: "1px solid #D0E6F8",
              borderRadius: "24px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "200px",
                borderRadius: "16px",
                backgroundColor: "#080840",
                padding: "20px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#00D9FF", fontSize: "12px", fontWeight: 600 }}>
                  {activeData.category}
                </span>
                <span style={{ color: "#D0E6F8", fontSize: "12px", fontWeight: 600 }}>
                  {activeData.year}
                </span>
              </div>
              <ActiveIcon size={34} color="#FFFFFF" />
            </div>

            <div>
              <h3
                className="font-editorial"
                style={{ ...styles.cardLogoText, fontSize: "28px", marginBottom: "4px" }}
              >
                {activeData.name}
              </h3>
              <p
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#3A70C8",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  margin: "0 0 10px",
                }}
              >
                Client: {activeData.client}
              </p>
              <p
                style={{
                  ...styles.cardDescription,
                  fontSize: "16px",
                  lineHeight: "24px",
                  marginBottom: "16px",
                }}
              >
                {activeData.description}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {activeData.tags.map((tag) => (
                  <div
                    key={tag}
                    style={{
                      ...styles.metricPill,
                      fontSize: "13px",
                      padding: "6px 12px",
                    }}
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ ...styles.logoBarWrapper, width: "100%" }}>
            <div style={styles.logoBarScroller}>
              <div style={styles.marqueeTrack}>{renderTechMarquee()}</div>
              <div style={styles.marqueeTrack}>{renderTechMarquee()}</div>
            </div>
          </div>

          <motion.div
            style={{
              width: "100%",
              aspectRatio: "16/9",
              borderRadius: "24px",
              overflow: "hidden",
              border: "1px solid #D0E6F8",
              backgroundColor: "#F5FBFE",
              boxShadow: "0 12px 32px rgba(8, 8, 64, 0.08)",
              marginTop: "8px",
            }}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            <video
              src="/videos/nexov-showcase.mp4"
              autoPlay
              loop
              muted
              playsInline
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                display: "block",
                borderRadius: "24px",
              }}
            />
          </motion.div>

          <div style={{ display: "flex", justifyContent: "center", paddingTop: "8px" }}>
            <a href="#contact" style={styles.exploreBtn}>
              Explore All Projects <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="work" style={styles.fullWidthWrapper}>
      <div
        style={{
          ...styles.container,
          transform: `scale(${scale})`,
          marginBottom: `${-1593 * (1 - scale)}px`,
        }}
      >
        {/* Header Section */}
        <div style={styles.headerFrame}>
          <div style={styles.pillRow}>
            <span style={styles.pillText}>OUR WORK</span>
          </div>

          <div style={styles.titleGroup}>
            <motion.h2
              className="font-editorial"
              style={styles.mainTitle}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
              variants={{
                visible: { transition: { staggerChildren: 0.05 } },
                hidden: {},
              }}
            >
              {"Ideas We've Brought to Life.".split(" ").map((word, i, arr) => (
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
              style={styles.subTitle}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              A selection of digital experiences, applications, and creative
              solutions developed to solve real-world challenges.
            </motion.p>
          </div>
        </div>

        {/* Content Wrapper */}
        <div style={styles.contentWrapper}>
          {/* Top Nav Bar */}
          <div
            ref={navRef}
            style={{
              ...styles.navBar,
              cursor: isDragging ? "grabbing" : "grab",
            }}
            className="hide-scrollbar"
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
          >
            {PORTFOLIO_PROJECTS.map((pill, index) => {
              const isActive = index === activeStudyIndex;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setActiveStudyIndex(index)}
                  style={{
                    ...styles.navPill,
                    border: "none",
                    backgroundColor: isActive ? "#080840" : "#FFFFFF",
                    color: isActive ? "#FFFFFF" : "#080840",
                  }}
                >
                  {pill.name}
                </button>
              );
            })}
          </div>

          {/* Top Featured Project Card */}
          <motion.div
            style={styles.topCard}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            <div style={styles.cardMainImageWrapper}>
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "16px",
                  backgroundColor: "#080840",
                  padding: "28px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      padding: "6px 14px",
                      borderRadius: "999px",
                      backgroundColor: "rgba(237, 250, 255, 0.12)",
                      color: "#EDFAFF",
                      fontSize: "13px",
                      fontWeight: 500,
                    }}
                  >
                    {activeData.category}
                  </span>
                  <span
                    style={{
                      color: "#00D9FF",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    {activeData.year}
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                  <div
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "16px",
                      backgroundColor: "rgba(58, 112, 200, 0.25)",
                      border: "1px solid rgba(208, 230, 248, 0.25)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ActiveIcon size={28} color="#00D9FF" />
                  </div>
                  <h3
                    className="font-editorial"
                    style={{
                      fontSize: "34px",
                      color: "#FFFFFF",
                      margin: 0,
                      fontWeight: 400,
                    }}
                  >
                    {activeData.name}
                  </h3>
                </div>

                <div
                  className="nexov-gradient-bar"
                  style={{ height: "4px", width: "65%", borderRadius: "999px" }}
                />
              </div>
            </div>

            <div style={styles.cardLogoWrapper}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "#3A70C8",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  Project Scope
                </span>
                <p
                  style={{
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "#080840",
                    margin: 0,
                    lineHeight: "22px",
                  }}
                >
                  {activeData.category}
                </p>
              </div>

              <div>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "#3A70C8",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    display: "block",
                    marginBottom: "2px",
                  }}
                >
                  Client
                </span>
                <p
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#080840",
                    margin: 0,
                    lineHeight: "20px",
                  }}
                >
                  {activeData.client}
                </p>
              </div>

              <div>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "#343B5B",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    display: "block",
                    marginBottom: "2px",
                  }}
                >
                  Delivered
                </span>
                <p
                  className="font-editorial"
                  style={{ fontSize: "34px", lineHeight: "40px", color: "#080840", margin: 0 }}
                >
                  {activeData.year}
                </p>
              </div>

              <a
                href="#contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  paddingTop: "14px",
                  borderTop: "1px solid #D0E6F8",
                  color: "#080840",
                  fontSize: "14px",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                <span>Start Similar</span>
                <ArrowUpRight size={16} color="#3A70C8" />
              </a>
            </div>

            <div style={styles.cardTextGroup}>
              <motion.div
                key={`desc-desktop-${activeStudyIndex}`}
                style={styles.cardDescription}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                {activeData.description}
              </motion.div>

              <div style={styles.metricsRow}>
                {activeData.tags.map((tag) => (
                  <div key={tag} style={styles.metricPill}>
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Technology Marquee Bar */}
          <div style={styles.logoBarWrapper}>
            <div style={styles.logoBarScroller}>
              <div style={styles.marqueeTrack}>{renderTechMarquee()}</div>
              <div style={styles.marqueeTrack}>{renderTechMarquee()}</div>
            </div>
          </div>

          {/* Bottom Rounded-Corner Looping NEXOV Showcase Video */}
          <motion.div
            style={styles.bottomCard}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            <video
              src="/videos/nexov-showcase.mp4"
              autoPlay
              loop
              muted
              playsInline
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                borderRadius: "24px",
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  fullWidthWrapper: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#FFFFFF",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    overflow: "hidden",
    borderBottom: "1px solid #D0E6F8",
  },
  container: {
    width: "1600px",
    height: "1593px",
    position: "relative",
    transformOrigin: "top center",
    flexShrink: 0,
  },
  headerFrame: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "16px",
    position: "absolute",
    width: "844px",
    left: "50%",
    transform: "translateX(-50%)",
    top: "68px",
  },
  pillRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "8px",
  },
  pillSquare: {
    width: "8px",
    height: "8px",
    backgroundColor: "#080840",
    borderRadius: "2px",
  },
  pillText: {
    fontFamily: "var(--font-ui)",
    fontWeight: 500,
    fontSize: "15px",
    letterSpacing: "0.06em",
    color: "#080840",
  },
  titleGroup: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "14px",
    width: "844px",
  },
  mainTitle: {
    fontWeight: 400,
    fontSize: "64px",
    lineHeight: "76px",
    textAlign: "center",
    letterSpacing: "-0.02em",
    color: "#080840",
    margin: 0,
    width: "760px",
  },
  subTitle: {
    fontFamily: "var(--font-ui)",
    fontWeight: 400,
    fontSize: "16px",
    lineHeight: "26px",
    textAlign: "center",
    color: "#343B5B",
    margin: 0,
    width: "560px",
  },
  contentWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
    position: "absolute",
    width: "945px",
    height: "1191px",
    left: "50%",
    transform: "translateX(-50%)",
    top: "322px",
  },
  navBar: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
    width: "945px",
    height: "72px",
    backgroundColor: "#EDFAFF",
    border: "1px solid #D0E6F8",
    borderRadius: "999px",
    flexShrink: 0,
    padding: "0 16px",
    overflowX: "auto",
    boxSizing: "border-box",
    userSelect: "none",
  },
  navPill: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: "8px 18px",
    borderRadius: "999px",
    fontFamily: "var(--font-ui)",
    fontWeight: 500,
    fontSize: "16px",
    lineHeight: "24px",
    whiteSpace: "nowrap",
    cursor: "pointer",
    transition: "all 0.2s ease-in-out",
  },
  topCard: {
    width: "945px",
    height: "510px",
    backgroundColor: "#F5FBFE",
    border: "1px solid #D0E6F8",
    borderRadius: "24px",
    position: "relative",
    flexShrink: 0,
  },
  cardMainImageWrapper: {
    position: "absolute",
    width: "625px",
    height: "261px",
    left: "30px",
    top: "30px",
  },
  cardLogoWrapper: {
    position: "absolute",
    width: "240px",
    height: "261px",
    right: "30px",
    top: "30px",
    backgroundColor: "#FFFFFF",
    border: "1px solid #D0E6F8",
    borderRadius: "16px",
    padding: "22px",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardLogoText: {
    fontWeight: 400,
    fontSize: "32px",
    color: "#080840",
    margin: 0,
  },
  cardTextGroup: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "16px",
    position: "absolute",
    width: "885px",
    left: "30px",
    top: "316px",
    bottom: "30px",
  },
  cardDescription: {
    fontFamily: "var(--font-ui)",
    fontWeight: 400,
    fontSize: "19px",
    lineHeight: "28px",
    color: "#343B5B",
    margin: 0,
    width: "100%",
  },
  metricsRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "10px",
    width: "100%",
  },
  metricPill: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: "6px 16px",
    backgroundColor: "#FFFFFF",
    border: "1px solid #D0E6F8",
    borderRadius: "999px",
    fontFamily: "var(--font-ui)",
    fontWeight: 500,
    fontSize: "15px",
    lineHeight: "22px",
    color: "#080840",
    whiteSpace: "nowrap",
  },
  logoBarWrapper: {
    width: "945px",
    height: "72px",
    backgroundColor: "#EDFAFF",
    border: "1px solid #D0E6F8",
    borderRadius: "999px",
    flexShrink: 0,
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
  },
  logoBarScroller: {
    display: "flex",
    width: "max-content",
    animation: "scrollMarquee 24s linear infinite",
  },
  marqueeTrack: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: "42px",
    paddingRight: "42px",
    width: "max-content",
    flexShrink: 0,
  },
  bottomCard: {
    width: "945px",
    height: "510px",
    backgroundColor: "#F5FBFE",
    border: "1px solid #D0E6F8",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 16px 40px rgba(8, 8, 64, 0.08)",
    position: "relative",
    flexShrink: 0,
  },
  exploreBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "12px 24px",
    borderRadius: "999px",
    backgroundColor: "#080840",
    color: "#FFFFFF",
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: "14px",
    textDecoration: "none",
  },
  exploreBtnLight: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "12px 24px",
    borderRadius: "999px",
    backgroundColor: "#FFFFFF",
    color: "#080840",
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: "14px",
    textDecoration: "none",
  },
};
