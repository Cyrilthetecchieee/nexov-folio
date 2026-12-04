"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Globe, Mail, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { BUDGET_OPTIONS, NEXOV_INFO, SERVICE_GROUPS } from "@/lib/nexov-data";
import { AnimatedWords, SectionPill } from "./MotionPrimitives";

interface FormState {
  fullName: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  description: string;
}

const initialFormState: FormState = {
  fullName: "",
  email: "",
  company: "",
  service: SERVICE_GROUPS[0].title,
  budget: BUDGET_OPTIONS[1],
  description: "",
};

export default function ContactNexov() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string; error?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to submit your inquiry. Please check your details.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Thank you! Your project inquiry has been received."
      );
      setForm(initialFormState);
    } catch {
      setStatus("error");
      setFeedback("Network error while sending your inquiry. Please email hello@nexov.in.");
    }
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#F5FBFE] py-20 md:py-28 px-5 sm:px-8 lg:px-12 border-b border-[#D0E6F8]"
    >
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Info Panel */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <SectionPill label="LET'S CONNECT" />
          <AnimatedWords
            as="h2"
            text="Have Something in Mind?"
            className="font-editorial text-[38px] sm:text-[50px] lg:text-[56px] leading-[1.16] tracking-[-0.02em] text-[#080840] m-0"
          />
          <p className="text-[16px] md:text-[17px] leading-[1.7] text-[#343B5B] m-0">
            Have an idea, a project, or a challenge to solve? Let&apos;s talk about
            how we can turn it into something meaningful.
          </p>

          <div className="flex flex-col gap-3.5 pt-2">
            <a
              href={`mailto:${NEXOV_INFO.email}`}
              className="flex items-center gap-4 rounded-2xl bg-white border border-[#D0E6F8] p-4 hover:border-[#3A70C8] transition-colors no-underline"
            >
              <span className="w-11 h-11 rounded-xl bg-[#EDFAFF] text-[#080840] flex items-center justify-center shrink-0">
                <Mail size={20} />
              </span>
              <div>
                <p className="text-[12px] font-medium uppercase tracking-wider text-[#3A70C8] m-0">
                  Email
                </p>
                <p className="text-[15px] font-semibold text-[#080840] m-0">
                  {NEXOV_INFO.email}
                </p>
              </div>
            </a>

            <a
              href={NEXOV_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-white border border-[#D0E6F8] p-4 hover:border-[#3A70C8] transition-colors no-underline"
            >
              <span className="w-11 h-11 rounded-xl bg-[#EDFAFF] text-[#080840] flex items-center justify-center shrink-0">
                <Globe size={20} />
              </span>
              <div>
                <p className="text-[12px] font-medium uppercase tracking-wider text-[#3A70C8] m-0">
                  Website
                </p>
                <p className="text-[15px] font-semibold text-[#080840] m-0">
                  {NEXOV_INFO.website}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl bg-white border border-[#D0E6F8] p-4">
              <span className="w-11 h-11 rounded-xl bg-[#EDFAFF] text-[#080840] flex items-center justify-center shrink-0">
                <MapPin size={20} />
              </span>
              <div>
                <p className="text-[12px] font-medium uppercase tracking-wider text-[#3A70C8] m-0">
                  Studio · Registered {NEXOV_INFO.established}
                </p>
                <p className="text-[15px] font-semibold text-[#080840] m-0">
                  {NEXOV_INFO.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 bg-white border border-[#D0E6F8] rounded-[28px] p-6 sm:p-8 lg:p-10 shadow-sm"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="fullName"
                  className="text-[13px] font-semibold text-[#080840]"
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Your full name"
                  className="h-12 px-4 rounded-xl bg-[#F5FBFE] border border-[#D0E6F8] text-[#080840] text-[15px] focus:outline-none focus:border-[#3A70C8]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="email"
                  className="text-[13px] font-semibold text-[#080840]"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="h-12 px-4 rounded-xl bg-[#F5FBFE] border border-[#D0E6F8] text-[#080840] text-[15px] focus:outline-none focus:border-[#3A70C8]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="company"
                  className="text-[13px] font-semibold text-[#080840]"
                >
                  Company / Project Name
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Company or project"
                  className="h-12 px-4 rounded-xl bg-[#F5FBFE] border border-[#D0E6F8] text-[#080840] text-[15px] focus:outline-none focus:border-[#3A70C8]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="service"
                  className="text-[13px] font-semibold text-[#080840]"
                >
                  Service Required *
                </label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="h-12 px-4 rounded-xl bg-[#F5FBFE] border border-[#D0E6F8] text-[#080840] text-[15px] focus:outline-none focus:border-[#3A70C8]"
                >
                  {SERVICE_GROUPS.map((group) => (
                    <option key={group.id} value={group.title}>
                      {group.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[13px] font-semibold text-[#080840]">
                Estimated Budget *
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {BUDGET_OPTIONS.map((option) => {
                  const selected = form.budget === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setForm({ ...form, budget: option })}
                      className={`py-2.5 px-3 rounded-xl text-[13px] font-medium border transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#080840] text-white border-[#080840]"
                          : "bg-[#F5FBFE] text-[#080840] border-[#D0E6F8] hover:border-[#3A70C8]"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="description"
                className="text-[13px] font-semibold text-[#080840]"
              >
                Project Description *
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows={4}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Tell us about your goals, timeline, and what you want to build..."
                className="p-4 rounded-xl bg-[#F5FBFE] border border-[#D0E6F8] text-[#080840] text-[15px] focus:outline-none focus:border-[#3A70C8] resize-y"
              />
            </div>

            {status === "success" && (
              <div className="flex items-center gap-2.5 rounded-xl bg-[#EDFAFF] border border-[#3A70C8]/40 px-4 py-3 text-[14px] text-[#080840]">
                <CheckCircle2 size={18} className="text-[#3A70C8] shrink-0" />
                <span>{feedback}</span>
              </div>
            )}

            {status === "error" && (
              <div className="flex items-center gap-2.5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-[14px] text-red-800">
                <AlertCircle size={18} className="shrink-0" />
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="h-13 px-8 rounded-full bg-[#080840] hover:bg-[#3A70C8] disabled:opacity-60 text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer border-0 w-full sm:w-fit"
            >
              <span>
                {status === "submitting" ? "Sending Inquiry..." : "Start a Project"}
              </span>
              <Send size={16} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
