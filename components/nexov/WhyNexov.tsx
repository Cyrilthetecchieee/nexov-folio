"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Compass, Cpu, Layers, TrendingUp } from "lucide-react";
import { WHY_NEXOV_HIGHLIGHTS } from "@/lib/nexov-data";

const highlightIcons = [Compass, Cpu, Layers, TrendingUp];

export default function WhyNexov() {
  const [scale, setScale] = useState(1);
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

  if (isMobile) {
    return (
      <section
        style={{
          width: "100%",
          backgroundColor: "#EDFAFF",
          padding: isTablet ? "72px 32px" : "60px 16px",
          boxSizing: "border-box",
          borderBottom: "1px solid #D0E6F8",
        }}
      >
        <motion.div
          style={{
            width: "100%",
            aspectRatio: "16/9",
            borderRadius: "16px",
            overflow: "hidden",
            marginBottom: "40px",
            position: "relative",
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <Image
            src="/images/why-nexov-banner.jpg"
            alt="NEXOV Studio Workspace"
            fill
            style={{ objectFit: "cover" }}
          />
        </motion.div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            marginBottom: "36px",
          }}
        >
          <div style={styles.pillRow}>
            <span style={styles.pillText}>WHY NEXOV</span>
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
            More Than Development. A Better Digital Partner.
          </h2>

          <p style={{ ...styles.subTitle, width: "100%", textAlign: "left" }}>
            We believe great digital products come from understanding the
            problem, thinking creatively, and building with purpose.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            marginBottom: "32px",
          }}
        >
          <div style={styles.pillRow}>
            <span style={styles.pillText}>OUR APPROACH</span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: isTablet ? "repeat(2, minmax(0, 1fr))" : "1fr",
              gap: "14px",
            }}
          >
            {WHY_NEXOV_HIGHLIGHTS.map((item, index) => {
              const Icon = highlightIcons[index];
              return (
                <div
                  key={item.title}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #D0E6F8",
                    borderRadius: "16px",
                    padding: "16px",
                  }}
                >
                  <div style={styles.approachIconBox}>
                    <Icon size={18} color="#3A70C8" />
                  </div>
                  <div>
                    <p
                      style={{
                        ...styles.approachItemText,
                        fontWeight: 600,
                        margin: "0 0 4px 0",
                      }}
                    >
                      {item.title}
                    </p>
                    <p
                      style={{
                        fontSize: "16px",
                        lineHeight: "24px",
                        color: "#343B5B",
                        margin: 0,
                      }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p
          style={{
            ...styles.bottomRightText,
            position: "relative",
            left: "auto",
            top: "auto",
            width: "100%",
            height: "auto",
          }}
        >
          We combine thoughtful design, modern technology, and purposeful
          development to turn ideas into meaningful digital products.
        </p>

        <a
          href="#contact"
          style={{
            ...styles.ctaWrapper,
            position: "relative",
            left: "auto",
            top: "auto",
            marginTop: "28px",
          }}
        >
          <div style={styles.ctaIconBox}>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
            >
              <path d="M13 17l5-5-5-5M6 17l5-5-5-5" />
            </svg>
          </div>
          <div style={styles.ctaTextBox}>
            <span className="font-editorial" style={styles.ctaText}>
              Start a Project
            </span>
          </div>
        </a>
      </section>
    );
  }

  return (
    <section style={styles.fullWidthWrapper}>
      <div
        style={{
          ...styles.container,
          transform: `scale(${scale})`,
          marginBottom: `${-1248 * (1 - scale)}px`,
        }}
      >
        {/* Top Studio Banner Image */}
        <motion.div
          style={styles.topImage}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <Image
            src="/images/why-nexov-banner.jpg"
            alt="NEXOV Studio Workspace"
            fill
            style={{ objectFit: "cover" }}
          />
        </motion.div>

        {/* Left Column */}
        <div style={styles.leftColumn}>
          <div style={styles.pillRow}>
            <span style={styles.pillText}>WHY NEXOV</span>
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
              {"More Than Development. A Better Digital Partner."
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
              style={styles.subTitle}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              We believe great digital products come from understanding the
              problem, thinking creatively, and building with purpose.
            </motion.p>
          </div>
        </div>

        {/* CTA Button */}
        <a href="#contact" style={styles.ctaWrapper}>
          <div style={styles.ctaIconBox}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
            >
              <path d="M13 17l5-5-5-5M6 17l5-5-5-5" />
            </svg>
          </div>
          <div style={styles.ctaTextBox}>
            <span className="font-editorial" style={styles.ctaText}>
              Start a Project
            </span>
          </div>
        </a>

        {/* Right Column */}
        <div style={styles.rightColumn}>
          <div style={styles.pillRow}>
            <span style={styles.pillText}>OUR APPROACH</span>
          </div>

          <motion.div
            style={styles.approachList}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
              hidden: {},
            }}
          >
            {WHY_NEXOV_HIGHLIGHTS.map((item, index) => {
              const Icon = highlightIcons[index];
              return (
                <motion.div
                  key={item.title}
                  style={styles.approachItem}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
                  }}
                >
                  <div style={styles.approachIconBox}>
                    <Icon size={18} color="#3A70C8" />
                  </div>
                  <span style={styles.approachItemText}>{item.title}</span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Right Description */}
        <motion.p
          style={styles.bottomRightText}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          We combine thoughtful design, modern technology, and purposeful
          development to turn ideas into meaningful digital products.
        </motion.p>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  fullWidthWrapper: {
    width: "100%",
    backgroundColor: "#EDFAFF",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    overflow: "hidden",
    borderBottom: "1px solid #D0E6F8",
  },
  container: {
    width: "1600px",
    height: "1248px",
    position: "relative",
    transformOrigin: "top center",
    flexShrink: 0,
  },
  topImage: {
    position: "absolute",
    width: "1600px",
    height: "709px",
    left: "0px",
    top: "0px",
    overflow: "hidden",
  },
  leftColumn: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "20px",
    position: "absolute",
    width: "680px",
    left: "80px",
    top: "745px",
  },
  pillRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "8px",
    height: "24px",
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
    alignItems: "flex-start",
    gap: "16px",
    width: "680px",
  },
  mainTitle: {
    fontWeight: 400,
    fontSize: "60px",
    lineHeight: "70px",
    letterSpacing: "-0.02em",
    color: "#080840",
    margin: 0,
    width: "680px",
  },
  subTitle: {
    fontFamily: "var(--font-ui)",
    fontWeight: 400,
    fontSize: "16px",
    lineHeight: "26px",
    color: "#343B5B",
    margin: 0,
    width: "598px",
  },
  ctaWrapper: {
    boxSizing: "border-box",
    display: "inline-flex",
    flexDirection: "row",
    alignItems: "center",
    padding: "4px",
    gap: "4px",
    position: "absolute",
    height: "56px",
    left: "80px",
    top: "1108px",
    border: "1.5px solid #080840",
    borderRadius: "999px",
    cursor: "pointer",
    textDecoration: "none",
  },
  ctaIconBox: {
    width: "46px",
    height: "46px",
    backgroundColor: "#080840",
    borderRadius: "999px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  ctaTextBox: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    padding: "0 22px",
    height: "46px",
    backgroundColor: "#080840",
    borderRadius: "999px",
    justifyContent: "center",
  },
  ctaText: {
    fontWeight: 700,
    fontSize: "17px",
    lineHeight: "26px",
    color: "#FFFFFF",
    margin: 0,
    whiteSpace: "nowrap",
  },
  rightColumn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "20px",
    position: "absolute",
    width: "380px",
    left: "1060px",
    top: "745px",
  },
  approachList: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "16px",
    width: "380px",
  },
  approachItem: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "12px",
    width: "380px",
  },
  approachIconBox: {
    width: "34px",
    height: "34px",
    backgroundColor: "#FFFFFF",
    border: "1px solid #D0E6F8",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  approachItemText: {
    fontFamily: "var(--font-ui)",
    fontWeight: 500,
    fontSize: "19px",
    lineHeight: "28px",
    color: "#080840",
  },
  bottomRightText: {
    position: "absolute",
    width: "430px",
    left: "1060px",
    top: "1045px",
    fontFamily: "var(--font-ui)",
    fontWeight: 400,
    fontSize: "16px",
    lineHeight: "26px",
    color: "#343B5B",
    margin: 0,
  },
};
