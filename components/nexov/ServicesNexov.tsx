"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Code2,
  Database,
  Globe,
  Layers,
  Palette,
  Server,
  ShieldCheck,
  Smartphone,
  TrendingUp,
} from "lucide-react";

const DesignCardVisual = () => (
  <div
    style={{
      position: "relative",
      width: "100%",
      height: "100%",
      background: "linear-gradient(135deg, #EDFAFF 0%, #D0E6F8 100%)",
      padding: "20px",
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      gap: "14px",
    }}
  >
    <div style={{ display: "flex", gap: "12px", height: "54%" }}>
      <div
        style={{
          flex: 1.15,
          backgroundColor: "#FFFFFF",
          borderRadius: "16px",
          padding: "18px",
          border: "1px solid #D0E6F8",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <p style={{ fontSize: "13px", fontWeight: 600, color: "#080840", margin: 0 }}>
          Design System
        </p>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          {["#080840", "#3A70C8", "#85ADE2", "#EDFAFF"].map((c) => (
            <div
              key={c}
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "8px",
                backgroundColor: c,
                border: "1px solid #D0E6F8",
              }}
            />
          ))}
        </div>
        <div
          style={{
            height: "6px",
            width: "100%",
            borderRadius: "999px",
            background: "linear-gradient(110deg, #00D9FF 0%, #0A52FF 32%, #7135FF 65%, #ED36F5 100%)",
          }}
        />
      </div>

      <div
        style={{
          flex: 1,
          backgroundColor: "#FFFFFF",
          borderRadius: "16px",
          padding: "18px",
          border: "1px solid #D0E6F8",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <p style={{ fontSize: "13px", fontWeight: 600, color: "#080840", margin: 0 }}>
          UI Flows
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div style={{ height: "14px", width: "85%", borderRadius: "6px", backgroundColor: "#EDFAFF" }} />
          <div style={{ height: "14px", width: "65%", borderRadius: "6px", backgroundColor: "#D0E6F8" }} />
          <div style={{ height: "14px", width: "95%", borderRadius: "6px", backgroundColor: "#3A70C8" }} />
        </div>
      </div>
    </div>

    <div
      style={{
        flex: 1,
        backgroundColor: "#FFFFFF",
        borderRadius: "16px",
        padding: "18px",
        border: "1px solid #D0E6F8",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <p style={{ fontSize: "13px", fontWeight: 600, color: "#080840", margin: 0 }}>
        Deliverables
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
        {["UI/UX Design", "Web Design", "Graphic Design", "Brand Identity"].map((item) => (
          <div key={item} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span
              style={{
                width: "18px",
                height: "18px",
                borderRadius: "50%",
                backgroundColor: "#3A70C8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Check size={11} color="#FFFFFF" strokeWidth={3} />
            </span>
            <span style={{ fontSize: "12px", fontWeight: 600, color: "#080840" }}>{item}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const WebCardVisual = () => (
  <div
    style={{
      position: "relative",
      width: "100%",
      height: "100%",
      background: "linear-gradient(135deg, #F5FBFE 0%, #D0E6F8 100%)",
      padding: "22px",
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    }}
  >
    <div
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: "16px",
        border: "1px solid #D0E6F8",
        padding: "18px",
        display: "flex",
        flexDirection: "column",
        gap: "14px",
        height: "100%",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: "6px" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#00D9FF" }} />
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#3A70C8" }} />
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#080840" }} />
        </div>
        <span style={{ fontSize: "11px", fontWeight: 600, color: "#3A70C8" }}>nexov.in/web</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", flex: 1 }}>
        {[
          { label: "Website Dev", icon: Globe },
          { label: "Web Apps", icon: Layers },
          { label: "Responsive UI", icon: Code2 },
          { label: "PWA Ready", icon: ShieldCheck },
        ].map((box) => {
          const IconComp = box.icon;
          return (
            <div
              key={box.label}
              style={{
                backgroundColor: "#F5FBFE",
                borderRadius: "12px",
                border: "1px solid #D0E6F8",
                padding: "14px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <IconComp size={20} color="#3A70C8" />
              <span style={{ fontSize: "13px", fontWeight: 600, color: "#080840" }}>
                {box.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

const MobileCardVisual = () => (
  <div
    style={{
      position: "relative",
      width: "100%",
      height: "100%",
      background: "linear-gradient(135deg, #EDFAFF 0%, #D0E6F8 100%)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      boxSizing: "border-box",
    }}
  >
    <div
      style={{
        width: "210px",
        height: "390px",
        backgroundColor: "#080840",
        borderRadius: "32px",
        padding: "10px",
        boxShadow: "0 20px 45px rgba(8, 8, 64, 0.22)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          flex: 1,
          backgroundColor: "#FFFFFF",
          borderRadius: "24px",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#080840" }}>Mobile App</span>
          <Smartphone size={15} color="#3A70C8" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {["Flutter", "React Native", "Swift", "Custom Software"].map((tech) => (
            <div
              key={tech}
              style={{
                backgroundColor: "#EDFAFF",
                borderRadius: "10px",
                padding: "10px 12px",
                fontSize: "12px",
                fontWeight: 600,
                color: "#080840",
                border: "1px solid #D0E6F8",
              }}
            >
              {tech}
            </div>
          ))}
        </div>
        <div
          style={{
            height: "6px",
            width: "100%",
            borderRadius: "999px",
            background: "linear-gradient(110deg, #00D9FF 0%, #0A52FF 32%, #7135FF 65%, #ED36F5 100%)",
          }}
        />
      </div>
    </div>
  </div>
);

const BackendCardVisual = () => (
  <div
    style={{
      position: "relative",
      width: "100%",
      height: "100%",
      background: "linear-gradient(135deg, #F5FBFE 0%, #D0E6F8 100%)",
      padding: "22px",
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    }}
  >
    <div
      style={{
        flex: 1,
        backgroundColor: "#080840",
        borderRadius: "16px",
        padding: "18px",
        color: "#EDFAFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: "12px", fontWeight: 600, color: "#00D9FF" }}>
          REST API & Database
        </span>
        <Server size={16} color="#85ADE2" />
      </div>
      <div style={{ fontFamily: "monospace", fontSize: "12px", lineHeight: 1.7, color: "#D0E6F8" }}>
        <div>POST /api/v1/products → 200 OK</div>
        <div>PostgreSQL + Prisma ORM</div>
        <div>Third-party Integrations</div>
      </div>
    </div>
    <div
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: "16px",
        border: "1px solid #D0E6F8",
        padding: "16px",
        display: "flex",
        flexWrap: "wrap",
        gap: "8px",
      }}
    >
      {["Full Stack", "Backend Dev", "REST APIs", "Database"].map((tag) => (
        <span
          key={tag}
          style={{
            padding: "6px 12px",
            borderRadius: "999px",
            backgroundColor: "#EDFAFF",
            color: "#080840",
            fontSize: "12px",
            fontWeight: 600,
          }}
        >
          {tag}
        </span>
      ))}
    </div>
  </div>
);

const GrowthCardVisual = () => (
  <div
    style={{
      position: "relative",
      width: "100%",
      height: "100%",
      background: "linear-gradient(135deg, #EDFAFF 0%, #D0E6F8 100%)",
      padding: "22px",
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      gap: "12px",
    }}
  >
    <div
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: "16px",
        border: "1px solid #D0E6F8",
        padding: "18px",
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "14px", fontWeight: 700, color: "#080840" }}>
          Growth & Reliability
        </span>
        <TrendingUp size={18} color="#3A70C8" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {[
          "SEO Services",
          "Digital Marketing",
          "Domain & Hosting",
          "Website Rebuilds",
          "Website Maintenance",
        ].map((item) => (
          <div
            key={item}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 12px",
              borderRadius: "10px",
              backgroundColor: "#F5FBFE",
              border: "1px solid #D0E6F8",
            }}
          >
            <span style={{ fontSize: "12px", fontWeight: 600, color: "#080840" }}>{item}</span>
            <ArrowUpRight size={14} color="#3A70C8" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default function ServicesNexov() {
  const [scale, setScale] = useState(1);
  const targetRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 767;
      setIsMobile(mobile);
      if (mobile) {
        setScale(1);
      } else {
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        const scaleX = screenWidth / 1600;
        const scaleY = screenHeight / 946;
        let newScale = Math.min(scaleX, scaleY);
        if (newScale > 1.2) newScale = 1.2;
        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const y1 = 0;
  const y2 = useTransform(scrollYProgress, [0, 0.25], [1200, 11]);
  const y3 = useTransform(scrollYProgress, [0.25, 0.5], [1200, 22]);
  const y4 = useTransform(scrollYProgress, [0.5, 0.75], [1200, 33]);
  const y5 = useTransform(scrollYProgress, [0.75, 0.98], [1200, 44]);

  const cardYs = [y1, y2, y3, y4, y5];

  const cards = [
    {
      bgColor: "#080840",
      badgeBg: "rgba(58, 112, 200, 0.4)",
      title: "UI/UX & Digital Design",
      desc: "Interfaces, brand systems, and graphic craft designed for clarity and modern digital engagement.",
      badges: ["UI/UX Design", "Web Design", "Graphic Design", "Brand Identity"],
      icon: <Palette size={52} color="#00D9FF" strokeWidth={1.6} />,
      rightSide: <DesignCardVisual />,
    },
    {
      bgColor: "#3A70C8",
      badgeBg: "rgba(255, 255, 255, 0.2)",
      title: "Web Development",
      desc: "Responsive business websites, web applications, and progressive web apps engineered for speed.",
      badges: [
        "Website Development",
        "Web Application Development",
        "Responsive Development",
        "Business Websites",
        "Progressive Web Applications",
      ],
      icon: <Code2 size={52} color="#FFFFFF" strokeWidth={1.6} />,
      rightSide: <WebCardVisual />,
    },
    {
      bgColor: "#0E1A6B",
      badgeBg: "rgba(58, 112, 200, 0.45)",
      title: "Mobile & Application Development",
      desc: "Cross-platform mobile experiences and custom software built with Flutter and React Native.",
      badges: [
        "Mobile App Development",
        "Flutter Development",
        "React Native Development",
        "Custom Software",
      ],
      icon: <Smartphone size={52} color="#00D9FF" strokeWidth={1.6} />,
      rightSide: <MobileCardVisual />,
    },
    {
      bgColor: "#2C5BB5",
      badgeBg: "rgba(255, 255, 255, 0.2)",
      title: "Backend & Technology",
      desc: "Full-stack architecture, REST APIs, database integration, and reliable third-party services.",
      badges: [
        "Full Stack Development",
        "Backend Development",
        "REST API Development",
        "Database Integration",
        "Third-party Integrations",
      ],
      icon: <Database size={52} color="#FFFFFF" strokeWidth={1.6} />,
      rightSide: <BackendCardVisual />,
    },
    {
      bgColor: "#080840",
      badgeBg: "rgba(58, 112, 200, 0.4)",
      title: "Digital Growth & Support",
      desc: "SEO, digital marketing, hosting, rebuilds, and maintenance to keep your product growing.",
      badges: [
        "SEO Services",
        "Digital Marketing",
        "Domain & Hosting",
        "Website Rebuilds",
        "Website Maintenance",
      ],
      icon: <TrendingUp size={52} color="#00D9FF" strokeWidth={1.6} />,
      rightSide: <GrowthCardVisual />,
    },
  ];

  if (isMobile) {
    return (
      <section
        id="services"
        style={{
          width: "100%",
          backgroundColor: "#EDFAFF",
          padding: "64px 16px",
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
            marginBottom: "48px",
          }}
        >
          <div style={styles.pillRow}>
            <span style={styles.pillText}>WHAT WE DO</span>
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
            Everything You Need to Build Digital.
          </h2>
          <p style={{ ...styles.subTitle, width: "100%", textAlign: "center" }}>
            From the first idea to the final product, we bring together the
            expertise needed to create and grow your digital presence.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              style={{
                backgroundColor: card.bgColor,
                borderRadius: "28px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                color: "white",
              }}
            >
              <div>{card.icon}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <h3
                  className="font-editorial"
                  style={{ fontSize: "30px", margin: 0, lineHeight: "38px", color: "#FFFFFF" }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-ui)",
                    fontSize: "16px",
                    lineHeight: "150%",
                    margin: 0,
                    color: "#EDFAFF",
                  }}
                >
                  {card.desc}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {card.badges.map((badge) => (
                    <div
                      key={badge}
                      style={{
                        ...styles.badge,
                        fontSize: "13px",
                        backgroundColor: card.badgeBg,
                      }}
                    >
                      {badge}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ width: "100%", height: "280px", borderRadius: "16px", overflow: "hidden" }}>
                {card.rightSide}
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginTop: "36px" }}>
          <a href="#contact" style={styles.discussBtn}>
            Discuss Your Project
          </a>
        </div>
      </section>
    );
  }

  return (
    <section
      id="services"
      ref={targetRef}
      style={styles.scrollTrack}
      className="nexov-services-track"
    >
      <div style={styles.stickyWindow} className="nexov-services-sticky">
        <div
          style={{ ...styles.container, transform: `scale(${scale})` }}
          className="nexov-services-container"
        >
          {/* Header Section */}
          <div style={styles.headerFrame} className="nexov-services-header">
            <div style={styles.pillRow}>
              <span style={styles.pillText}>WHAT WE DO</span>
            </div>
            <div style={styles.titleGroup} className="nexov-services-title-group">
              <motion.h2
                className="font-editorial nexov-services-title"
                style={styles.mainTitle}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.5 }}
                variants={{
                  visible: { transition: { staggerChildren: 0.05 } },
                  hidden: {},
                }}
              >
                {"Everything You Need to Build Digital."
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
                className="nexov-services-subtitle"
                style={styles.subTitle}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                From the first idea to the final product, we bring together the
                expertise needed to create and grow your digital presence.
              </motion.p>
            </div>
          </div>

          {/* Sticky Stacking Cards */}
          <div
            style={styles.cardsContainer}
            className="nexov-services-cards"
          >
            {cards.map((card, idx) => (
              <motion.div
                key={idx}
                style={{
                  ...styles.card,
                  backgroundColor: card.bgColor,
                  y: cardYs[idx],
                  zIndex: idx + 1,
                }}
                className="nexov-services-card"
              >
                <div style={styles.cardLeftCol} className="nexov-services-card-copy">
                  <div style={styles.cardIcon} className="nexov-services-card-icon">
                    {card.icon}
                  </div>
                  <div style={styles.cardContent}>
                    <div style={styles.cardTextGroup}>
                      <h3
                        className="font-editorial nexov-services-card-title"
                        style={styles.cardTitle}
                      >
                        {card.title}
                      </h3>
                      <p className="nexov-services-card-description" style={styles.cardDesc}>
                        {card.desc}
                      </p>
                    </div>
                    <div style={styles.badgesRow}>
                      {card.badges.map((badge) => (
                        <div
                          key={badge}
                          style={{ ...styles.badge, backgroundColor: card.badgeBg }}
                        >
                          {badge}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div
                  style={{ ...styles.cardImage, overflow: "hidden" }}
                  className="nexov-services-card-visual"
                >
                  {card.rightSide}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Discuss Your Project CTA */}
          <div style={styles.ctaBottom}>
            <a href="#contact" style={styles.discussBtn}>
              Discuss Your Project
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  scrollTrack: {
    width: "100%",
    height: "460vh",
    backgroundColor: "#EDFAFF",
    position: "relative",
    borderBottom: "1px solid #D0E6F8",
  },
  stickyWindow: {
    position: "sticky",
    top: 0,
    width: "100%",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  container: {
    width: "1600px",
    height: "946px",
    position: "relative",
    transformOrigin: "center center",
    flexShrink: 0,
  },
  headerFrame: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "14px",
    position: "absolute",
    width: "860px",
    left: "50%",
    transform: "translateX(-50%)",
    top: "36px",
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
    gap: "12px",
    width: "860px",
  },
  mainTitle: {
    fontWeight: 400,
    fontSize: "64px",
    lineHeight: "76px",
    textAlign: "center",
    letterSpacing: "-0.02em",
    color: "#080840",
    margin: 0,
    width: "840px",
  },
  subTitle: {
    fontFamily: "var(--font-ui)",
    fontWeight: 400,
    fontSize: "16px",
    lineHeight: "26px",
    textAlign: "center",
    color: "#343B5B",
    margin: 0,
    width: "648px",
  },
  cardsContainer: {
    position: "absolute",
    width: "1240px",
    height: "474px",
    left: "180px",
    top: "312px",
  },
  card: {
    width: "1240px",
    height: "474px",
    borderRadius: "24px",
    position: "absolute",
    left: 0,
    top: 0,
    flexShrink: 0,
    boxShadow: "0px -10px 30px rgba(8, 8, 64, 0.12)",
  },
  cardLeftCol: {
    position: "absolute",
    left: "40px",
    top: "36px",
    bottom: "36px",
    width: "664px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardIcon: {
    width: "68px",
    height: "68px",
    borderRadius: "18px",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    border: "1px solid rgba(255, 255, 255, 0.18)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  cardContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "18px",
    width: "100%",
  },
  cardTextGroup: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "8px",
    width: "620px",
  },
  cardTitle: {
    fontWeight: 400,
    fontSize: "38px",
    lineHeight: "46px",
    color: "#FFFFFF",
    margin: 0,
  },
  cardDesc: {
    fontFamily: "var(--font-ui)",
    fontWeight: 400,
    fontSize: "16px",
    lineHeight: "25px",
    color: "#EDFAFF",
    margin: 0,
  },
  badgesRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "8px",
    width: "100%",
    flexWrap: "wrap",
  },
  badge: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: "5px 14px",
    borderRadius: "999px",
    fontFamily: "var(--font-ui)",
    fontWeight: 500,
    fontSize: "14px",
    lineHeight: "22px",
    color: "#FFFFFF",
    whiteSpace: "nowrap",
  },
  cardImage: {
    position: "absolute",
    width: "476px",
    height: "446px",
    right: "14px",
    top: "14px",
    backgroundColor: "#FFFFFF",
    borderRadius: "16px",
  },
  ctaBottom: {
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    bottom: "28px",
  },
  discussBtn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "14px 30px",
    borderRadius: "999px",
    backgroundColor: "#080840",
    color: "#FFFFFF",
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: "15px",
    textDecoration: "none",
  },
};
