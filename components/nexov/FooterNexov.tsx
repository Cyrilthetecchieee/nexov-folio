"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { NAV_LINKS, NEXOV_INFO } from "@/lib/nexov-data";
import { HERO_RIBBON_LOGOS } from "./BrandLogos";

const floatingBadges = [
  // Left arc (4 balanced badges framing the 2-line headline without overlapping text)
  { brand: HERO_RIBBON_LOGOS[1], left: "185px", top: "78px", delay: 0.15 }, // React (top-left)
  { brand: HERO_RIBBON_LOGOS[0], left: "82px", top: "215px", delay: 0.22 }, // Next.js (upper-mid left)
  { brand: HERO_RIBBON_LOGOS[2], left: "145px", top: "365px", delay: 0.29 }, // TypeScript (lower-mid left)
  { brand: HERO_RIBBON_LOGOS[8], left: "305px", top: "495px", delay: 0.36 }, // Flutter (bottom-left)

  // Right arc (4 balanced badges mirroring the left side)
  { brand: HERO_RIBBON_LOGOS[10], left: "1185px", top: "78px", delay: 0.18 }, // Figma (top-right)
  { brand: HERO_RIBBON_LOGOS[6], left: "1288px", top: "215px", delay: 0.25 }, // PostgreSQL (upper-mid right)
  { brand: HERO_RIBBON_LOGOS[5], left: "1225px", top: "365px", delay: 0.32 }, // Node.js (lower-mid right)
  { brand: HERO_RIBBON_LOGOS[4], left: "1065px", top: "495px", delay: 0.39 }, // Tailwind CSS (bottom-right)
];

export default function FooterNexov() {
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 1279;
      setIsMobile(mobile);

      if (!mobile) {
        const availableWidth = window.innerWidth - 160;
        const newScale = availableWidth / 1440;
        setScale(newScale);
      } else {
        setScale(1);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const calculatePupilOffset = (eyeCenterX: number, eyeCenterY: number) => {
    if (!containerRef.current || scale <= 0) return { x: 0, y: 0 };

    const rect = containerRef.current.getBoundingClientRect();
    const absEyeX = rect.left + eyeCenterX * scale;
    const absEyeY = rect.top + eyeCenterY * scale;

    const dx = (mousePos.x - absEyeX) / scale;
    const dy = (mousePos.y - absEyeY) / scale;

    const angle = Math.atan2(dy, dx);

    const Rx = (263.87 - 98.62) / 2;
    const Ry = (438 - 98.62) / 2;

    const maxDist =
      (Rx * Ry) /
      Math.sqrt(
        Math.pow(Ry * Math.cos(angle), 2) + Math.pow(Rx * Math.sin(angle), 2)
      );

    const distToMouse = Math.sqrt(dx * dx + dy * dy);
    const dist = Math.min(distToMouse * 0.3, maxDist);

    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
    };
  };

  const leftPupilOffset = calculatePupilOffset(557, 1020);
  const rightPupilOffset = calculatePupilOffset(883, 1020);

  return (
    <footer>
      <style>{`
        .nexov-footer-wrapper {
          width: 100%;
          background: #080840;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          overflow: hidden;
          font-family: var(--font-ui);
          position: relative;
        }

        .nexov-footer-container {
          width: 1440px;
          height: 1793px;
          position: absolute;
          top: 0;
          transform-origin: top center;
          flex-shrink: 0;
        }

        .nexov-footer-ellipse {
          position: absolute;
          width: 1989px;
          height: 1989px;
          left: calc(50% - 1989px / 2);
          top: 601px;
          background: linear-gradient(180deg, #132580 0%, #080840 72%);
          border: 1px solid rgba(208, 230, 248, 0.2);
          border-radius: 50%;
        }

        .nexov-footer-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0px;
          gap: 34px;
          position: absolute;
          width: 860px;
          left: calc(50% - 430px);
          top: 105px;
        }

        .nexov-footer-title {
          font-family: var(--font-display);
          font-weight: 400;
          font-size: 132px;
          line-height: 150px;
          text-align: center;
          letter-spacing: -0.02em;
          color: #FFFFFF;
          margin: 0;
        }

        .nexov-footer-cta {
          display: inline-flex;
          flex-direction: row;
          align-items: center;
          padding: 6px;
          gap: 4px;
          border: 1.5px solid #FFFFFF;
          border-radius: 999px;
          cursor: pointer;
          text-decoration: none;
          transition: opacity 0.2s;
        }

        .nexov-footer-cta:hover {
          opacity: 0.92;
        }

        .nexov-footer-cta-text-box {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 10px 26px;
          background: #FFFFFF;
          border-radius: 999px;
        }

        .nexov-footer-cta-text {
          font-family: var(--font-display);
          font-weight: 400;
          font-size: 24px;
          color: #080840;
          margin: 0;
        }

        .nexov-footer-cta-arrow {
          width: 58px;
          height: 58px;
          background: #FFFFFF;
          border-radius: 999px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .nexov-eyes-container {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 62px;
          position: absolute;
          width: 590px;
          height: 438px;
          left: calc(50% - 295px);
          top: 801px;
        }

        .nexov-eye {
          width: 263.87px;
          height: 438px;
          background: #FFFFFF;
          border-radius: 50%;
          position: relative;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
        }

        .nexov-pupil {
          position: absolute;
          width: 98.62px;
          height: 98.62px;
          background: #080840;
          border-radius: 50%;
          left: calc(50% - 49.31px);
          top: calc(50% - 49.31px);
          transition: transform 0.08s ease-out;
        }

        .nexov-floating-icon {
          position: absolute;
          width: 70px;
          height: 70px;
          border-radius: 18px;
          background: #FFFFFF;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.24);
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .nexov-footer-links-row {
          position: absolute;
          width: 100%;
          height: 220px;
          left: 0;
          top: 1470px;
        }

        .nexov-footer-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 13px;
          position: absolute;
        }

        .nexov-col-title {
          font-weight: 600;
          font-size: 16px;
          letter-spacing: 0.06em;
          line-height: 24px;
          text-transform: uppercase;
          color: #00D9FF;
          margin: 0;
        }

        .nexov-col-links {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .nexov-link-item {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          text-decoration: none;
          transition: opacity 0.2s;
        }

        .nexov-link-item:hover {
          opacity: 0.8;
        }

        .nexov-link-text {
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          color: #FFFFFF;
          margin: 0;
        }

        .nexov-company-info {
          display: flex;
          flex-direction: column;
          gap: 10px;
          width: 240px;
        }

        .nexov-company-text {
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          color: #EDFAFF;
          margin: 0;
        }

        .nexov-logo-center {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          position: absolute;
          left: 0;
          right: 0;
          width: 100%;
          top: 1525px;
          pointer-events: none;
        }

        .nexov-copyright {
          position: absolute;
          left: 0;
          right: 0;
          width: 100%;
          text-align: center;
          top: 1742px;
          font-weight: 400;
          font-size: 15px;
          color: #85ADE2;
          margin: 0;
          white-space: nowrap;
        }
      `}</style>

      {isMobile ? (
        <div
          style={{
            width: "100%",
            backgroundColor: "#080840",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            overflow: "hidden",
            position: "relative",
            paddingTop: "64px",
          }}
        >
          <motion.h2
            style={{
              fontSize: "50px",
              lineHeight: "60px",
              textAlign: "center",
              color: "#FFFFFF",
              margin: "0 20px 36px",
              fontFamily: "var(--font-display)",
              fontWeight: 400,
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            Have Something in Mind?
          </motion.h2>

          <a
            href="#contact"
            className="nexov-footer-cta"
            style={{ marginBottom: "56px", zIndex: 2 }}
          >
            <div className="nexov-footer-cta-text-box">
              <p className="nexov-footer-cta-text" style={{ fontSize: "20px" }}>
                Start a Project
              </p>
            </div>
            <div
              className="nexov-footer-cta-arrow"
              style={{ width: "48px", height: "48px" }}
            >
              <svg
                width="14"
                height="19"
                viewBox="0 0 14 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.5415 1.54199L11.8123 9.76074L1.5415 17.9795"
                  stroke="#080840"
                  strokeWidth="3.08"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="3.08 3.08"
                />
              </svg>
            </div>
          </a>

          <div
            style={{
              width: "100%",
              backgroundColor: "#0E1B6E",
              padding: "56px 24px 40px",
              display: "flex",
              flexDirection: "column",
              gap: "36px",
              alignItems: "center",
              borderRadius: "40px 40px 0 0",
              boxSizing: "border-box",
              borderTop: "1px solid rgba(208, 230, 248, 0.25)",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "28px",
                width: "100%",
                maxWidth: "420px",
              }}
            >
              <div className="nexov-footer-col" style={{ position: "relative" }}>
                <h4 className="nexov-col-title" style={{ fontSize: "14px" }}>
                  Navigation
                </h4>
                <div className="nexov-col-links">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="nexov-link-item"
                    >
                      <p className="nexov-link-text" style={{ fontSize: "14px" }}>
                        {item.label}
                      </p>
                    </a>
                  ))}
                </div>
              </div>

              <div className="nexov-footer-col" style={{ position: "relative" }}>
                <h4 className="nexov-col-title" style={{ fontSize: "14px" }}>
                  Services
                </h4>
                <div className="nexov-col-links">
                  {[
                    "UI/UX & Design",
                    "Web Development",
                    "Mobile Apps",
                    "Backend & APIs",
                    "Growth & Support",
                  ].map((srv) => (
                    <a key={srv} href="#services" className="nexov-link-item">
                      <p className="nexov-link-text" style={{ fontSize: "14px" }}>
                        {srv}
                      </p>
                    </a>
                  ))}
                </div>
              </div>

              <div className="nexov-footer-col" style={{ position: "relative" }}>
                <h4 className="nexov-col-title" style={{ fontSize: "14px" }}>
                  Connect
                </h4>
                <div className="nexov-col-links">
                  <a
                    href={`mailto:${NEXOV_INFO.email}`}
                    className="nexov-link-item"
                  >
                    <p className="nexov-link-text" style={{ fontSize: "14px" }}>
                      {NEXOV_INFO.email}
                    </p>
                  </a>
                  <a
                    href={NEXOV_INFO.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nexov-link-item"
                  >
                    <p className="nexov-link-text" style={{ fontSize: "14px" }}>
                      nexov.in
                    </p>
                  </a>
                </div>
              </div>

              <div className="nexov-footer-col" style={{ position: "relative" }}>
                <h4 className="nexov-col-title" style={{ fontSize: "14px" }}>
                  NEXOV
                </h4>
                <div className="nexov-company-info" style={{ width: "100%" }}>
                  <p
                    className="nexov-company-text"
                    style={{ fontSize: "13px", lineHeight: "20px" }}
                  >
                    Creating meaningful digital experiences through thoughtful
                    design, modern development, and technology.
                  </p>
                  <p
                    className="nexov-company-text"
                    style={{ fontSize: "13px", color: "#85ADE2" }}
                  >
                    {NEXOV_INFO.location} · Registered {NEXOV_INFO.established}
                  </p>
                </div>
              </div>
            </div>

            <a
              href="#home"
              aria-label="NEXOV Home"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: "12px",
              }}
            >
              <Image
                src="/images/nexov-logo-transparent.png"
                alt="NEXOV Logo"
                width={190}
                height={36}
                style={{ objectFit: "contain" }}
              />
            </a>

            <p
              style={{
                textAlign: "center",
                fontSize: "14px",
                color: "#85ADE2",
                margin: 0,
              }}
            >
              © 2023–2026 NEXOV ({NEXOV_INFO.location}). All rights reserved.
            </p>
          </div>
        </div>
      ) : (
        <div
          className="nexov-footer-wrapper"
          style={{ height: `${1793 * scale}px` }}
        >
          <div
            className="nexov-footer-container"
            ref={containerRef}
            style={{ transform: `scale(${scale})` }}
          >
            <motion.div
              className="nexov-footer-ellipse"
              initial={{ y: 600, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            />

            {floatingBadges.map((item) => (
              <motion.div
                key={item.brand.id}
                title={item.brand.name}
                className="nexov-floating-icon"
                style={{ left: item.left, top: item.top }}
                initial={{ opacity: 0, scale: 0.85, y: 12 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                whileHover={{ y: -4, scale: 1.06 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: item.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {item.brand.render(36)}
              </motion.div>
            ))}

            <div className="nexov-footer-header">
              <motion.h2
                className="nexov-footer-title"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.4 }}
                variants={{
                  visible: {
                    transition: { staggerChildren: 0.05, delayChildren: 0.3 },
                  },
                  hidden: {},
                }}
              >
                {"Have Something in Mind?".split(" ").map((word, i, arr) => (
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

              <motion.a
                href="#contact"
                className="nexov-footer-cta"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <div className="nexov-footer-cta-text-box">
                  <p className="nexov-footer-cta-text">Start a Project</p>
                </div>
                <div className="nexov-footer-cta-arrow">
                  <svg
                    width="14"
                    height="19"
                    viewBox="0 0 14 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1.5415 1.54199L11.8123 9.76074L1.5415 17.9795"
                      stroke="#080840"
                      strokeWidth="3.08"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="3.08 3.08"
                    />
                  </svg>
                </div>
              </motion.a>
            </div>

            <div className="nexov-eyes-container">
              <div className="nexov-eye">
                <div
                  className="nexov-pupil"
                  style={{
                    transform: `translate(${leftPupilOffset.x}px, ${leftPupilOffset.y}px)`,
                  }}
                />
              </div>
              <div className="nexov-eye">
                <div
                  className="nexov-pupil"
                  style={{
                    transform: `translate(${rightPupilOffset.x}px, ${rightPupilOffset.y}px)`,
                  }}
                />
              </div>
            </div>

            <motion.div
              className="nexov-footer-links-row"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.1 }}
              variants={{
                visible: {
                  transition: { staggerChildren: 0.1, delayChildren: 0.3 },
                },
                hidden: {},
              }}
            >
              {/* Navigation Column */}
              <motion.div
                className="nexov-footer-col"
                style={{ left: "0px" }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
              >
                <h4 className="nexov-col-title">Navigation</h4>
                <div className="nexov-col-links">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="nexov-link-item"
                    >
                      <p className="nexov-link-text">{item.label}</p>
                    </a>
                  ))}
                </div>
              </motion.div>

              {/* NEXOV Description Column */}
              <motion.div
                className="nexov-footer-col"
                style={{ left: "180px" }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
              >
                <h4 className="nexov-col-title">NEXOV</h4>
                <div className="nexov-company-info">
                  <p className="nexov-company-text">
                    Creating meaningful digital experiences through thoughtful
                    design, modern development, and technology.
                  </p>
                  <p
                    className="nexov-company-text"
                    style={{ marginTop: "6px", color: "#85ADE2" }}
                  >
                    {NEXOV_INFO.location} · Registered {NEXOV_INFO.established}
                  </p>
                </div>
              </motion.div>

              {/* Connect Column */}
              <motion.div
                className="nexov-footer-col"
                style={{ left: "1020px" }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
              >
                <h4 className="nexov-col-title">Connect</h4>
                <div className="nexov-col-links">
                  <a
                    href={`mailto:${NEXOV_INFO.email}`}
                    className="nexov-link-item"
                  >
                    <p className="nexov-link-text">{NEXOV_INFO.email}</p>
                  </a>
                  <a
                    href={NEXOV_INFO.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nexov-link-item"
                  >
                    <p className="nexov-link-text">{NEXOV_INFO.website}</p>
                  </a>
                  <div className="nexov-link-item">
                    <p className="nexov-link-text">{NEXOV_INFO.location}</p>
                  </div>
                </div>
              </motion.div>

              {/* Services Column */}
              <motion.div
                className="nexov-footer-col"
                style={{ left: "1250px" }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
              >
                <h4 className="nexov-col-title">Services</h4>
                <div className="nexov-col-links">
                  {[
                    "UI/UX & Design",
                    "Web Development",
                    "Mobile Apps",
                    "Backend & APIs",
                    "Growth & Support",
                  ].map((srv) => (
                    <a key={srv} href="#services" className="nexov-link-item">
                      <p className="nexov-link-text">{srv}</p>
                    </a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Centered Official NEXOV Logo (Background Removed) */}
            <div className="nexov-logo-center">
              <motion.a
                href="#home"
                aria-label="NEXOV Home"
                initial={{ opacity: 0, scale: 0.88 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "auto",
                }}
              >
                <Image
                  src="/images/nexov-logo-transparent.png"
                  alt="NEXOV Logo"
                  width={290}
                  height={56}
                  style={{ objectFit: "contain" }}
                />
              </motion.a>
            </div>

            <motion.p
              className="nexov-copyright"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              © 2023–2026 NEXOV ({NEXOV_INFO.location}). All rights reserved.
            </motion.p>
          </div>
        </div>
      )}
    </footer>
  );
}
