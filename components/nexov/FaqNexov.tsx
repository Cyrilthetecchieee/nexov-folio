"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const faqs = [
  {
    number: "01",
    question: "What digital products does NEXOV build?",
    answer:
      "We design and develop UI/UX interfaces, brand identities, responsive business websites, progressive web applications, cross-platform mobile apps, REST APIs, and custom full-stack software.",
  },
  {
    number: "02",
    question: "Which technologies do you specialize in?",
    answer:
      "Our engineering stack includes Next.js, React, TypeScript, JavaScript, Tailwind CSS, Node.js, PostgreSQL, Prisma, React Native, Flutter, Swift, Figma, and Vercel.",
  },
  {
    number: "03",
    question: "How does your working process run?",
    answer:
      "Every engagement follows four clear phases: 01 Discover (goals & scope), 02 Plan & Design (flows & interfaces), 03 Build (modern engineering), and 04 Launch & Support (deployment & handover).",
  },
  {
    number: "04",
    question: "Do you handle redesigns, hosting, and maintenance?",
    answer:
      "Yes. Alongside new product development, we provide website rebuilds, domain and hosting setup, SEO services, digital marketing, and ongoing website maintenance.",
  },
  {
    number: "05",
    question: "How do we start a project with NEXOV?",
    answer:
      "Share your goals, required service, and estimated budget through our contact form below or email hello@nexov.in — our team in Erode, India (registered in 2023) will follow up promptly.",
  },
];

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function FaqNexov() {
  const [activeQuestion, setActiveQuestion] = useState(0);

  return (
    <section
      id="faq"
      className="nexov-faq-root relative w-full bg-[#EDFAFF] overflow-hidden py-[80px] lg:py-[100px] px-6 sm:px-12 lg:px-16 border-b border-[#D0E6F8]"
    >
      <style>{`
        #faq .nexov-faq-serif {
          font-family: var(--font-display);
        }
        #faq .nexov-faq-sans {
          font-family: var(--font-ui);
        }
      `}</style>

      <div className="max-w-[1472px] mx-auto flex flex-col gap-12 lg:gap-16">
        {/* Editorial Header Row — matching TestimonialsNexov typography */}
        <motion.div
          initial={{ opacity: 0, y: -32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: LUXURY_EASE }}
          className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-8 lg:gap-12"
        >
          <div className="max-w-[680px] flex flex-col gap-4 lg:gap-6">
            <div className="inline-flex items-center">
              <span className="nexov-faq-sans font-normal text-[20px] lg:text-[24px] leading-[1.2] tracking-[-0.02em] text-[#080840]">
                FAQs
              </span>
            </div>

            <h2 className="nexov-faq-serif font-normal text-[44px] sm:text-[60px] lg:text-[76px] leading-[1.15] lg:leading-[1.2] tracking-[-0.04em] text-[#080840] m-0">
              Everything You Need to Know
            </h2>
          </div>

          <p className="nexov-faq-sans font-normal text-[18px] sm:text-[20px] lg:text-[24px] leading-[1.6] tracking-[-0.02em] text-[#080840]/80 max-w-[543px] m-0">
            Clear answers about how NEXOV designs, builds, and supports modern
            digital products from our studio in Erode, India.
          </p>
        </motion.div>

        {/* Precision Two-Card Interactive Split (Midnight Navy Questions + Pure White Answer) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Card: Questions */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="lg:col-span-6 bg-[#080840] rounded-[28px] p-7 sm:p-9 lg:p-11 flex flex-col justify-between gap-6 shadow-[0_20px_48px_rgba(8,8,64,0.14)]"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <span className="nexov-faq-sans text-[14px] uppercase tracking-[0.12em] font-medium text-[#00D9FF]">
                Questions
              </span>
              <span className="nexov-faq-serif text-[18px] text-white/60">
                {faqs[activeQuestion].number} / 05
              </span>
            </div>

            <div className="flex flex-col divide-y divide-white/12">
              {faqs.map((faq, idx) => {
                const isActive = activeQuestion === idx;
                return (
                  <button
                    key={faq.number}
                    type="button"
                    onClick={() => setActiveQuestion(idx)}
                    className="group w-full text-left bg-transparent border-0 py-4 first:pt-1 last:pb-1 cursor-pointer flex items-baseline gap-4 sm:gap-6 transition-colors"
                  >
                    <span
                      className={`nexov-faq-serif text-[18px] sm:text-[22px] tracking-[-0.02em] shrink-0 transition-colors duration-300 ${
                        isActive
                          ? "text-[#00D9FF]"
                          : "text-white/45 group-hover:text-white/80"
                      }`}
                    >
                      {faq.number}
                    </span>
                    <span
                      className={`nexov-faq-serif text-[21px] sm:text-[25px] lg:text-[28px] leading-[1.3] tracking-[-0.02em] transition-colors duration-300 ${
                        isActive
                          ? "text-white"
                          : "text-white/70 group-hover:text-white"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Card: Active Answer */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.08, ease: LUXURY_EASE }}
            className="lg:col-span-6 bg-white border border-[#D0E6F8] rounded-[28px] p-7 sm:p-9 lg:p-11 flex flex-col justify-between gap-8 shadow-[0_14px_36px_rgba(8,8,64,0.05)]"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-[#D0E6F8] pb-4">
                <span className="nexov-faq-sans text-[14px] uppercase tracking-[0.12em] font-medium text-[#3A70C8]">
                  Answer · {faqs[activeQuestion].number}
                </span>
                <span className="nexov-faq-sans text-[13px] text-[#343B5B]">
                  NEXOV · Registered 2023
                </span>
              </div>

              <div className="flex flex-col gap-5 pt-1">
                <motion.h3
                  key={`faq-title-${activeQuestion}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className="nexov-faq-serif font-normal text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.22] tracking-[-0.03em] text-[#080840] m-0"
                >
                  {faqs[activeQuestion].question}
                </motion.h3>

                <motion.p
                  key={`faq-body-${activeQuestion}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.06, ease: LUXURY_EASE }}
                  className="nexov-faq-sans font-normal text-[16px] sm:text-[18px] leading-[1.75] text-[#080840]/80 m-0"
                >
                  {faqs[activeQuestion].answer}
                </motion.p>
              </div>
            </div>

            <div className="pt-6 border-t border-[#D0E6F8] flex flex-wrap items-center justify-between gap-4">
              <p className="nexov-faq-contact-copy nexov-faq-sans text-[15px] sm:text-[16px] text-[#343B5B] m-0">
                Have another question for our Erode studio?
              </p>

              <a
                href="#contact"
                className="nexov-faq-sans inline-flex items-center gap-2 rounded-full bg-[#080840] hover:bg-[#3A70C8] text-white text-[14px] font-medium px-5 py-2.5 transition-colors no-underline"
              >
                <span>Contact Us</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
