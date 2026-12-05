"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import {
  Check,
  Code2,
  Compass,
  Database,
  Globe,
  Layers,
  Rocket,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { PROCESS_STEPS, TECHNOLOGIES } from "@/lib/nexov-data";

const DiscoverVisual = () => (
  <div
    style={{
      width: "100%",
      height: "100%",
      padding: "22px",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      boxSizing: "border-box",
      backgroundColor: "#FFFFFF",
    }}
  >
    <div
      style={{
        flex: 1,
        backgroundColor: "#F5FBFE",
        border: "1px solid #D0E6F8",
        borderRadius: "16px",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h4 style={{ margin: 0, fontFamily: "var(--font-ui)", fontWeight: 600, fontSize: "18px", color: "#080840" }}>
          Discovery Scope
        </h4>
        <Compass size={20} color="#3A70C8" />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <div
          style={{
            width: "118px",
            height: "118px",
            borderRadius: "50%",
            background: "conic-gradient(#080840 0% 40%, #3A70C8 40% 75%, #85ADE2 75% 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: "82px",
              height: "82px",
              backgroundColor: "#F5FBFE",
              borderRadius: "50%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ fontWeight: 700, fontSize: "20px", color: "#080840" }}>01</span>
            <span style={{ fontSize: "11px", color: "#343B5B" }}>Discover</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px", flex: 1 }}>
          {[
            { label: "Goals", pct: 92, color: "#080840" },
            { label: "Audience", pct: 84, color: "#3A70C8" },
            { label: "Scope", pct: 78, color: "#85ADE2" },
          ].map((row) => (
            <div key={row.label} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontSize: "12px", fontWeight: 600, color: "#080840" }}>{row.label}</span>
              <div style={{ height: "8px", backgroundColor: "#D0E6F8", borderRadius: "999px", overflow: "hidden" }}>
                <div style={{ width: `${row.pct}%`, height: "100%", backgroundColor: row.color, borderRadius: "999px" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div
      style={{
        height: "160px",
        backgroundColor: "#EDFAFF",
        border: "1px solid #D0E6F8",
        borderRadius: "16px",
        padding: "18px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <span style={{ fontSize: "14px", fontWeight: 600, color: "#080840" }}>
        Key Inputs
      </span>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
        {["Business Goals", "Target Users", "Requirements", "Challenges"].map((item) => (
          <div
            key={item}
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "10px",
              padding: "8px 10px",
              border: "1px solid #D0E6F8",
              fontSize: "12px",
              fontWeight: 600,
              color: "#080840",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  </div>
);

const PlanDesignVisual = () => (
  <div
    style={{
      width: "100%",
      height: "100%",
      padding: "22px",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      boxSizing: "border-box",
      backgroundColor: "#FFFFFF",
    }}
  >
    <div
      style={{
        flex: 1,
        backgroundColor: "#F5FBFE",
        border: "1px solid #D0E6F8",
        borderRadius: "16px",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h4 style={{ margin: 0, fontSize: "18px", fontWeight: 600, color: "#080840" }}>
          Architecture & Flows
        </h4>
        <Layers size={20} color="#3A70C8" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
        {["Wireframes", "User Flows", "UI Kit", "Prototypes", "Typography", "Responsive"].map(
          (block, idx) => (
            <div
              key={block}
              style={{
                padding: "14px 10px",
                borderRadius: "12px",
                backgroundColor: idx % 2 === 0 ? "#080840" : "#FFFFFF",
                color: idx % 2 === 0 ? "#FFFFFF" : "#080840",
                border: "1px solid #D0E6F8",
                fontSize: "12px",
                fontWeight: 600,
                textAlign: "center",
              }}
            >
              {block}
            </div>
          )
        )}
      </div>

      <div
        className="nexov-gradient-bar"
        style={{ height: "6px", width: "100%", borderRadius: "999px" }}
      />
    </div>

    <div
      style={{
        height: "150px",
        backgroundColor: "#080840",
        borderRadius: "16px",
        padding: "18px",
        color: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <span style={{ fontSize: "12px", color: "#00D9FF", fontWeight: 600 }}>
        02 — Plan & Design
      </span>
      <p className="font-editorial" style={{ fontSize: "24px", margin: 0 }}>
        Structured Flows & Thoughtful Interfaces
      </p>
      <span style={{ fontSize: "12px", color: "#85ADE2" }}>Figma · Design Systems</span>
    </div>
  </div>
);

const BuildVisual = () => (
  <div
    style={{
      width: "100%",
      height: "100%",
      padding: "22px",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      boxSizing: "border-box",
      backgroundColor: "#FFFFFF",
    }}
  >
    <div
      style={{
        flex: 1.1,
        backgroundColor: "#080840",
        borderRadius: "16px",
        padding: "20px",
        color: "#EDFAFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "13px", fontWeight: 600, color: "#00D9FF" }}>
          Modern Engineering
        </span>
        <Code2 size={18} color="#85ADE2" />
      </div>
      <div
        style={{
          fontFamily: "monospace",
          fontSize: "12px",
          lineHeight: 1.8,
          color: "#D0E6F8",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}
      >
        {[
          "Next.js + React + TypeScript",
          "Node.js + PostgreSQL + Prisma",
          "Flutter & React Native Mobile",
          "Clean, Maintainable Architecture",
        ].map((item) => (
          <div
            key={item}
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <Check
              size={14}
              strokeWidth={2.2}
              color="#00D9FF"
              style={{ flexShrink: 0 }}
              aria-hidden="true"
            />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", flex: 0.9 }}>
      {[
        { label: "Web Platforms", icon: Globe },
        { label: "Mobile Apps", icon: Smartphone },
        { label: "REST APIs", icon: Database },
        { label: "Verified QA", icon: ShieldCheck },
      ].map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            style={{
              backgroundColor: "#F5FBFE",
              border: "1px solid #D0E6F8",
              borderRadius: "14px",
              padding: "14px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Icon size={18} color="#3A70C8" />
            <span style={{ fontSize: "13px", fontWeight: 600, color: "#080840" }}>
              {card.label}
            </span>
          </div>
        );
      })}
    </div>
  </div>
);

const LaunchSupportVisual = () => (
  <div
    style={{
      width: "100%",
      height: "100%",
      padding: "22px",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      boxSizing: "border-box",
      backgroundColor: "#FFFFFF",
    }}
  >
    <div
      style={{
        flex: 1,
        backgroundColor: "#F5FBFE",
        border: "1px solid #D0E6F8",
        borderRadius: "16px",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h4 style={{ margin: 0, fontSize: "18px", fontWeight: 600, color: "#080840" }}>
          Launch Readiness
        </h4>
        <Rocket size={20} color="#3A70C8" />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {[
          "Production Deployment",
          "Domain, SSL & Cloud Hosting",
          "Documentation & Handover",
          "Ongoing Maintenance & Support",
        ].map((check) => (
          <div
            key={check}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: "#FFFFFF",
              border: "1px solid #D0E6F8",
              borderRadius: "12px",
              padding: "12px 14px",
            }}
          >
            <span style={{ fontSize: "13px", fontWeight: 600, color: "#080840" }}>{check}</span>
            <span
              style={{
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                backgroundColor: "#3A70C8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Check size={12} color="#FFFFFF" strokeWidth={3} />
            </span>
          </div>
        ))}
      </div>

      <div
        className="nexov-gradient-bar"
        style={{ height: "6px", width: "100%", borderRadius: "999px" }}
      />
    </div>
  </div>
);

export default function ProcessNexov() {
  const [scale, setScale] = useState(1);
  const [viewportWidth, setViewportWidth] = useState(1600);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const targetRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.25) setActiveStepIndex(0);
    else if (latest < 0.5) setActiveStepIndex(1);
    else if (latest < 0.75) setActiveStepIndex(2);
    else setActiveStepIndex(3);
  });

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 767;
      setIsMobile(mobile);
      if (mobile) {
        setScale(1);
        setViewportWidth(window.innerWidth);
      } else {
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        const clientW = document.documentElement.clientWidth;
        setViewportWidth(clientW);
        const scaleX = screenWidth / 1600;
        const scaleY = screenHeight / 906;
        let newScale = Math.min(scaleX, scaleY);
        if (newScale > 1.2) newScale = 1.2;
        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const steps = [
    {
      name: PROCESS_STEPS[0].label,
      title: PROCESS_STEPS[0].title,
      desc: PROCESS_STEPS[0].description,
      design: <DiscoverVisual />,
    },
    {
      name: PROCESS_STEPS[1].label,
      title: PROCESS_STEPS[1].title,
      desc: PROCESS_STEPS[1].description,
      design: <PlanDesignVisual />,
    },
    {
      name: PROCESS_STEPS[2].label,
      title: PROCESS_STEPS[2].title,
      desc: PROCESS_STEPS[2].description,
      design: <BuildVisual />,
    },
    {
      name: PROCESS_STEPS[3].label,
      title: PROCESS_STEPS[3].title,
      desc: PROCESS_STEPS[3].description,
      design: <LaunchSupportVisual />,
    },
  ];

  const renderTechMarquee = () => (
    <>
      {TECHNOLOGIES.map((tech, idx) => (
        <div key={`${tech}-${idx}`} style={styles.metricGroup}>
          <span className="font-editorial" style={styles.metricValue}>
            {tech}
          </span>
          <span style={styles.metricLabel}>/ Modern Stack</span>
        </div>
      ))}
    </>
  );

  if (isMobile) {
    return (
      <section
        style={{
          width: "100%",
          backgroundColor: "#080840",
          padding: "64px 16px",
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
            marginBottom: "44px",
          }}
        >
          <div style={styles.pillRow}>
            <span style={styles.pillText}>WORKING PROCESS</span>
          </div>
          <h2
            className="font-editorial"
            style={{
              ...styles.mainTitle,
              width: "100%",
              fontSize: "38px",
              lineHeight: "46px",
            }}
          >
            From First Thought to Final Product.
          </h2>
          <p style={{ ...styles.subTitle, width: "100%" }}>
            Powered by Modern Technology — thoughtful design and purposeful
            engineering from discovery to launch.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "44px",
            marginBottom: "52px",
          }}
        >
          {steps.map((step, idx) => (
            <div
              key={idx}
              style={{ display: "flex", flexDirection: "column", gap: "18px" }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span
                  style={{
                    color: "#00D9FF",
                    fontFamily: "var(--font-ui)",
                    fontWeight: 600,
                    fontSize: "16px",
                  }}
                >
                  {step.name}
                </span>
                <h3
                  className="font-editorial"
                  style={{ ...styles.rightTitle, fontSize: "30px", lineHeight: "36px" }}
                >
                  {step.title}
                </h3>
                <p style={{ ...styles.rightDesc, fontSize: "16px" }}>{step.desc}</p>
              </div>
              <div
                style={{
                  width: "100%",
                  height: "420px",
                  backgroundColor: "#FFFFFF",
                  borderRadius: "24px",
                  overflow: "hidden",
                }}
              >
                {step.design}
              </div>
            </div>
          ))}
        </div>

        <div style={{ width: "100%", overflow: "hidden" }}>
          <div style={styles.metricsMarqueeScroller}>
            <div style={styles.metricsTrack}>{renderTechMarquee()}</div>
            <div style={styles.metricsTrack}>{renderTechMarquee()}</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={targetRef}
      style={styles.fullWidthWrapper}
      className="nexov-process-track"
    >
      <div
        style={{
          ...styles.stickyWindow,
          height: `${1077 * scale}px`,
        }}
        className="nexov-process-sticky"
      >
        <div
          style={{
            ...styles.container,
            transform: `scale(${scale})`,
          }}
          className="nexov-process-container"
        >
          {/* Top Rounded Royal/Navy Area */}
          <div
            style={{
              ...styles.topNavyArea,
              width: `${viewportWidth / scale}px`,
              left: "50%",
              transform: "translateX(-50%)",
            }}
            className="nexov-process-top-area"
          />

          {/* Header */}
          <div style={styles.headerFrame} className="nexov-process-header">
            <div style={styles.pillRow}>
              <span style={styles.pillText}>WORKING PROCESS</span>
            </div>

            <div style={styles.titleGroup} className="nexov-process-title-group">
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
                {"From First Thought to Final Product."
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
              <p style={styles.subTitle} className="nexov-process-subtitle">
                Powered by Modern Technology — structured discovery, design,
                engineering, and ongoing support.
              </p>
            </div>
          </div>

          {/* Left Navigation */}
          <div
            style={styles.leftNavContainer}
            className="nexov-process-navigation"
          >
            <div style={styles.navTrack} className="nexov-process-nav-track">
              <div
                style={{
                  ...styles.navIndicator,
                  top: `${activeStepIndex * 53}px`,
                }}
              />
            </div>

            <div style={styles.navTextList} className="nexov-process-nav-list">
              {steps.map((step, index) => {
                const isActive = index === activeStepIndex;
                return (
                  <div
                    key={step.name}
                    onClick={() => setActiveStepIndex(index)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setActiveStepIndex(index);
                      }
                    }}
                    style={{
                      ...styles.navItem,
                      color: isActive ? "#FFFFFF" : "#85ADE2",
                      fontWeight: isActive ? 600 : 400,
                      cursor: "pointer",
                      transition: "color 0.3s ease",
                    }}
                    className="nexov-process-nav-item"
                  >
                    {step.name}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center Preview Card */}
          <div style={styles.centerImageBox} className="nexov-process-preview">
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#FFFFFF",
                borderRadius: "24px",
                overflow: "hidden",
              }}
            >
              {steps[activeStepIndex].design}
            </div>
          </div>

          {/* Right Step Description */}
          <div style={styles.rightTextBox} className="nexov-process-description">
            <motion.h3
              key={`title-${activeStepIndex}`}
              className="font-editorial"
              style={styles.rightTitle}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              {steps[activeStepIndex].title}
            </motion.h3>
            <motion.p
              key={`desc-${activeStepIndex}`}
              style={styles.rightDesc}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.05 }}
            >
              {steps[activeStepIndex].desc}
            </motion.p>
          </div>

          {/* Bottom Technology Showcase Marquee */}
          <div
            style={{
              ...styles.metricsMarqueeWrapper,
              width: `${viewportWidth / scale}px`,
              left: "50%",
              transform: "translateX(-50%)",
            }}
            className="nexov-process-marquee"
          >
            <div style={styles.metricsMarqueeScroller}>
              <div style={styles.metricsTrack}>{renderTechMarquee()}</div>
              <div style={styles.metricsTrack}>{renderTechMarquee()}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  fullWidthWrapper: {
    width: "100%",
    backgroundColor: "#080840",
    position: "relative",
    height: "400vh",
  },
  stickyWindow: {
    position: "sticky",
    top: 0,
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    backgroundColor: "#080840",
    overflow: "hidden",
  },
  container: {
    width: "1600px",
    height: "1077px",
    position: "relative",
    transformOrigin: "top center",
    flexShrink: 0,
  },
  topNavyArea: {
    position: "absolute",
    width: "1600px",
    height: "906px",
    left: "0px",
    top: "0px",
    backgroundColor: "#0E1B6E",
    borderRadius: "0px 0px 60px 60px",
    borderBottom: "1px solid rgba(208, 230, 248, 0.2)",
  },
  headerFrame: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "16px",
    position: "absolute",
    width: "845px",
    left: "50%",
    transform: "translateX(-50%)",
    top: "64px",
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
    backgroundColor: "#00D9FF",
    borderRadius: "2px",
  },
  pillText: {
    fontFamily: "var(--font-ui)",
    fontWeight: 500,
    fontSize: "15px",
    letterSpacing: "0.06em",
    color: "#EDFAFF",
  },
  titleGroup: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "12px",
    width: "845px",
  },
  mainTitle: {
    fontWeight: 400,
    fontSize: "62px",
    lineHeight: "74px",
    letterSpacing: "-0.02em",
    color: "#FFFFFF",
    margin: 0,
    textAlign: "center",
  },
  subTitle: {
    fontFamily: "var(--font-ui)",
    fontWeight: 400,
    fontSize: "16px",
    lineHeight: "26px",
    color: "#D0E6F8",
    margin: 0,
    textAlign: "center",
    width: "560px",
  },
  leftNavContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "22px",
    position: "absolute",
    width: "260px",
    height: "206px",
    left: "120px",
    top: "322px",
  },
  navTrack: {
    width: "12px",
    height: "206px",
    backgroundColor: "rgba(58, 112, 200, 0.35)",
    borderRadius: "999px",
    position: "relative",
    flexShrink: 0,
  },
  navIndicator: {
    position: "absolute",
    width: "12px",
    height: "47px",
    left: "0px",
    backgroundColor: "#FFFFFF",
    borderRadius: "999px",
    transition: "top 0.3s ease",
  },
  navTextList: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "25px",
    width: "220px",
  },
  navItem: {
    fontFamily: "var(--font-ui)",
    fontSize: "18px",
    lineHeight: "28px",
    whiteSpace: "nowrap",
  },
  centerImageBox: {
    position: "absolute",
    width: "466px",
    height: "504px",
    left: "calc(50% - 233px)",
    top: "322px",
    backgroundColor: "#FFFFFF",
    borderRadius: "24px",
    boxShadow: "0 24px 50px rgba(0, 0, 0, 0.25)",
  },
  rightTextBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "10px",
    position: "absolute",
    width: "389px",
    left: "1091px",
    top: "640px",
  },
  rightTitle: {
    fontWeight: 400,
    fontSize: "42px",
    lineHeight: "52px",
    color: "#FFFFFF",
    margin: 0,
  },
  rightDesc: {
    fontFamily: "var(--font-ui)",
    fontWeight: 400,
    fontSize: "16px",
    lineHeight: "26px",
    color: "#EDFAFF",
    margin: 0,
  },
  metricsMarqueeWrapper: {
    position: "absolute",
    left: "0",
    top: "940px",
    width: "1600px",
    height: "88px",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
  },
  metricsMarqueeScroller: {
    display: "flex",
    width: "max-content",
    animation: "scrollMarquee 32s linear infinite",
  },
  metricsTrack: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "44px",
    paddingRight: "44px",
    width: "max-content",
    flexShrink: 0,
  },
  metricGroup: {
    display: "flex",
    flexDirection: "row",
    alignItems: "baseline",
    gap: "8px",
  },
  metricValue: {
    fontWeight: 400,
    fontSize: "46px",
    lineHeight: "64px",
    color: "#FFFFFF",
    whiteSpace: "nowrap",
  },
  metricLabel: {
    fontFamily: "var(--font-ui)",
    fontWeight: 400,
    fontSize: "14px",
    lineHeight: "24px",
    color: "#85ADE2",
    whiteSpace: "nowrap",
  },
};
