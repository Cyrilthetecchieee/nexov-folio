"use client";

import React from "react";
import { motion } from "framer-motion";

const engagementScopes = [
  {
    name: "Focused Design & Web",
    amount: "$500–$2,000",
    period: "/ project scope",
    description:
      "Ideal for brand identity, UI/UX design, or modern responsive business websites.",
    featured: false,
    features: [
      "UI/UX & Web Design",
      "Brand Identity System",
      "Responsive Development",
      "SEO Foundations",
      "Domain & Hosting Setup",
    ],
  },
  {
    name: "Web & Mobile Applications",
    amount: "$2,000–$5,000",
    period: "/ project scope",
    description:
      "For growing businesses building custom web platforms or cross-platform mobile apps.",
    featured: false,
    features: [
      "Web Application Development",
      "Flutter / React Native Apps",
      "REST API Development",
      "Database Integration",
      "Third-Party Integrations",
    ],
  },
  {
    name: "End-to-End Digital Product",
    amount: "$5,000+",
    period: "/ custom scope",
    description:
      "Complete product architecture from discovery and UI/UX to full-stack engineering and support.",
    featured: true,
    features: [
      "End-to-End Product Design",
      "Full Stack & Custom Software",
      "Web + Mobile Ecosystem",
      "Scalable Cloud Deployment",
      "Ongoing Maintenance & Support",
    ],
  },
];

export default function EngagementNexov() {
  return (
    <section className="nexov-pricing-section">
      <style>{`
        .nexov-pricing-section {
          width: 100%;
          background: #F5FBFE;
          border-bottom: 1px solid #D0E6F8;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 88px 20px;
          font-family: var(--font-ui);
          position: relative;
          box-sizing: border-box;
        }

        .nexov-pricing-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 18px;
          margin-bottom: 60px;
        }

        .nexov-pricing-tag {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 8px;
        }

        .nexov-pricing-tag-text {
          font-weight: 500;
          font-size: 15px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #080840;
        }

        .nexov-pricing-title-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
        }

        .nexov-pricing-title {
          font-family: var(--font-display);
          font-weight: 400;
          font-size: 64px;
          line-height: 76px;
          text-align: center;
          letter-spacing: -0.02em;
          color: #080840;
          margin: 0;
        }

        .nexov-pricing-subtitle {
          font-weight: 400;
          font-size: 16px;
          line-height: 26px;
          text-align: center;
          color: #343B5B;
          max-width: 540px;
          margin: 0;
        }

        .nexov-pricing-cards {
          display: flex;
          flex-direction: column;
          gap: 20px;
          width: 945px;
          max-width: 100%;
        }

        .nexov-pricing-card {
          width: 100%;
          background: #FFFFFF;
          border: 1px solid #D0E6F8;
          border-radius: 24px;
          display: flex;
          flex-direction: row;
          align-items: stretch;
          gap: 36px;
          padding: 36px 40px;
          position: relative;
          box-sizing: border-box;
          justify-content: space-between;
          transition: all 0.3s ease;
        }

        .nexov-pricing-card:hover {
          background: #080840;
          border-color: #080840;
        }

        .nexov-pricing-card:hover .nexov-plan-name,
        .nexov-pricing-card:hover .nexov-price-amount,
        .nexov-pricing-card:hover .nexov-plan-description,
        .nexov-pricing-card:hover .nexov-included-title,
        .nexov-pricing-card:hover .nexov-feature-text {
          color: #FFFFFF;
        }

        .nexov-pricing-card:hover .nexov-price-period {
          color: #85ADE2;
        }

        .nexov-pricing-card:hover .nexov-feature-dot {
          background: #00D9FF;
        }

        .nexov-pricing-card:hover .nexov-card-right {
          background: rgba(58, 112, 200, 0.16);
          border-color: rgba(208, 230, 248, 0.22);
        }

        .nexov-pricing-card.enterprise {
          background: #080840;
          border-color: #080840;
          color: #FFFFFF;
        }

        .nexov-card-left {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 22px;
          flex: 1.3;
        }

        .nexov-plan-name {
          font-weight: 600;
          font-size: 16px;
          line-height: 24px;
          color: #3A70C8;
          margin: 0;
          transition: color 0.3s ease;
        }

        .enterprise .nexov-plan-name {
          color: #00D9FF;
        }

        .nexov-plan-price-container {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .nexov-price-row {
          display: flex;
          flex-direction: row;
          align-items: baseline;
          gap: 8px;
          flex-wrap: wrap;
        }

        .nexov-price-amount {
          font-family: var(--font-classic);
          font-weight: 400;
          font-size: 42px;
          line-height: 54px;
          letter-spacing: -0.02em;
          color: #080840;
          margin: 0;
          transition: color 0.3s ease;
        }

        .enterprise .nexov-price-amount {
          color: #FFFFFF;
        }

        .nexov-price-period {
          font-weight: 400;
          font-size: 15px;
          line-height: 22px;
          color: #343B5B;
          margin: 0;
          transition: color 0.3s ease;
        }

        .enterprise .nexov-price-period {
          color: #85ADE2;
        }

        .nexov-plan-description {
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          color: #343B5B;
          margin: 0;
          transition: color 0.3s ease;
        }

        .enterprise .nexov-plan-description {
          color: #EDFAFF;
        }

        .nexov-get-started-btn {
          display: inline-flex;
          flex-direction: row;
          align-items: center;
          padding: 4px;
          gap: 4px;
          border: 1px solid #D0E6F8;
          border-radius: 999px;
          width: max-content;
          cursor: pointer;
          margin-top: 6px;
          text-decoration: none;
        }

        .nexov-btn-text-container {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 6px 18px;
          background: #EDFAFF;
          border-radius: 999px;
        }

        .nexov-btn-text {
          font-family: var(--font-ui);
          font-weight: 700;
          font-size: 16px;
          line-height: 26px;
          color: #080840;
          margin: 0;
        }

        .nexov-btn-arrow-container {
          width: 38px;
          height: 38px;
          background: #EDFAFF;
          border-radius: 999px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .nexov-card-right {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 16px;
          flex: 1;
          background: #F5FBFE;
          border: 1px solid #D0E6F8;
          border-radius: 18px;
          padding: 24px 26px;
          box-sizing: border-box;
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        .enterprise .nexov-card-right {
          background: rgba(58, 112, 200, 0.16);
          border-color: rgba(208, 230, 248, 0.22);
        }

        .nexov-included-title {
          font-weight: 600;
          font-size: 16px;
          line-height: 24px;
          color: #080840;
          margin: 0;
          transition: color 0.3s ease;
        }

        .enterprise .nexov-included-title {
          color: #FFFFFF;
        }

        .nexov-features-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .nexov-feature-item {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 10px;
        }

        .nexov-feature-dot {
          width: 7px;
          height: 7px;
          background: #3A70C8;
          border-radius: 2px;
          flex-shrink: 0;
          transition: background 0.3s ease;
        }

        .enterprise .nexov-feature-dot {
          background: #00D9FF;
        }

        .nexov-feature-text {
          font-weight: 400;
          font-size: 15px;
          line-height: 22px;
          color: #343B5B;
          margin: 0;
          transition: color 0.3s ease;
        }

        .enterprise .nexov-feature-text {
          color: #EDFAFF;
        }

        @media (max-width: 900px) {
          .nexov-pricing-section {
            padding: 64px 20px;
          }
          .nexov-pricing-card {
            flex-direction: column;
            padding: 28px;
            gap: 24px;
          }
          .nexov-card-left, .nexov-card-right {
            width: 100%;
          }
          .nexov-pricing-title {
            font-size: 40px;
            line-height: 48px;
          }
        }
      `}</style>

      <div className="nexov-pricing-header">
        <div className="nexov-pricing-tag">
          <div className="nexov-pricing-tag-text">Engagement Scopes</div>
        </div>
        <div className="nexov-pricing-title-container">
          <motion.h2
            className="nexov-pricing-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
              hidden: {},
            }}
          >
            {"Tailored Scopes for Every Stage".split(" ").map((word, i, arr) => (
              <React.Fragment key={i}>
                <span className="nexov-word-mask">
                  <motion.span
                    variants={{
                      hidden: { y: "115%", opacity: 0 },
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
          </motion.h2>
          <motion.p
            className="nexov-pricing-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Focused builds starting under $500 up to full-scale digital product
            partnerships — scoped transparently around your goals.
          </motion.p>
        </div>
      </div>

      <motion.div
        className="nexov-pricing-cards"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
        variants={{
          visible: { transition: { staggerChildren: 0.18 } },
          hidden: {},
        }}
      >
        {engagementScopes.map((plan) => (
          <motion.div
            key={plan.name}
            className={`nexov-pricing-card ${plan.featured ? "enterprise" : ""}`}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
          >
            <div className="nexov-card-left">
              <h3 className="nexov-plan-name">{plan.name}</h3>
              <div className="nexov-plan-price-container">
                <div className="nexov-price-row">
                  <p className="nexov-price-amount">{plan.amount}</p>
                  <p className="nexov-price-period">{plan.period}</p>
                </div>
                <p className="nexov-plan-description">{plan.description}</p>
              </div>
              <a href="#contact" className="nexov-get-started-btn">
                <div className="nexov-btn-text-container">
                  <p className="nexov-btn-text">Start a Project</p>
                </div>
                <div className="nexov-btn-arrow-container">
                  <svg
                    width="9"
                    height="12"
                    viewBox="0 0 9 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 1L7.5 6L1 11"
                      stroke="#080840"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="2 2"
                    />
                  </svg>
                </div>
              </a>
            </div>

            <div className="nexov-card-right">
              <h4 className="nexov-included-title">Typical Scope</h4>
              <div className="nexov-features-list">
                {plan.features.map((feat) => (
                  <div key={feat} className="nexov-feature-item">
                    <div className="nexov-feature-dot" />
                    <p className="nexov-feature-text">{feat}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
