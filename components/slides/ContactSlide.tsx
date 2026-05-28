"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ClipReveal } from "@/components/ui/ClipReveal";
import { SlideReveal } from "@/components/ui/SlideReveal";
import { ScribbleUnderline } from "@/components/ui/ScribbleUnderline";

const EMAIL = "rohithrajuwork@gmail.com";

const socials = [
  { label: "GitHub ↗", url: "https://github.com/rohithraju-ops" },
  { label: "LinkedIn ↗", url: "https://www.linkedin.com/in/rohith-raju/" },
  { label: "Resume ↗", url: "/resume.pdf" },
];

const contactLinkStyle: React.CSSProperties = {
  fontFamily: "-apple-system, 'Helvetica Neue', 'Arial Black', Helvetica, sans-serif",
  fontSize: "clamp(16px, 2.2vw, 28px)",
  fontWeight: 700,
  letterSpacing: "-0.02em",
  color: "var(--text)",
  transition: "color 0.18s",
  display: "inline-block",
  background: "none",
  border: "none",
  padding: 0,
  textAlign: "left",
};

export function ContactSlide() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  return (
    <div
      style={{
        height: "100%",
        display: "grid",
        gridTemplateRows: "auto 1fr auto auto",
        padding: "48px 52px",
      }}
    >
      {/* Heading — clip reveal per line */}
      <div>
        <ClipReveal delay={0.05} duration={0.65}>
          <h2
            style={{
              fontFamily:
                "-apple-system, 'Helvetica Neue', 'Arial Black', Helvetica, sans-serif",
              fontSize: "clamp(44px, 7vw, 96px)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 0.9,
              color: "var(--text)",
            }}
          >
            Get in
          </h2>
        </ClipReveal>
        <ClipReveal delay={0.14} duration={0.65}>
          <h2
            style={{
              fontFamily:
                "-apple-system, 'Helvetica Neue', 'Arial Black', Helvetica, sans-serif",
              fontSize: "clamp(44px, 7vw, 96px)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 0.9,
              color: "var(--text)",
            }}
          >
            touch.
          </h2>
        </ClipReveal>
        <ScribbleUnderline maxWidth={310} />
      </div>

      {/* Email copy button + phone */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 14,
        }}
      >
        <SlideReveal delay={0.22}>
          {/* Email — copy to clipboard with flip feedback */}
          <button
            onClick={handleCopy}
            style={{ ...contactLinkStyle, overflow: "hidden" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--red)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--text)"; }}
          >
            <div style={{ overflow: "hidden", lineHeight: 1.2, height: "1.2em" }}>
              <motion.div
                animate={{ y: copied ? "-50%" : "0%" }}
                transition={{ ease: [0.2, 0.8, 0.2, 1], duration: 0.32 }}
              >
                <div>{EMAIL}</div>
                <div style={{ color: "var(--green)" }}>Copied ✓</div>
              </motion.div>
            </div>
          </button>
        </SlideReveal>

        <SlideReveal delay={0.28}>
          <a
            href="tel:+16232102389"
            style={contactLinkStyle}
            onMouseEnter={(e) => { (e.target as HTMLAnchorElement).style.color = "var(--red)"; }}
            onMouseLeave={(e) => { (e.target as HTMLAnchorElement).style.color = "var(--text)"; }}
          >
            +1 (623) 210-2389
          </a>
        </SlideReveal>
      </div>

      {/* Socials */}
      <SlideReveal delay={0.34}>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target={s.url !== "#" ? "_blank" : undefined}
              rel={s.url !== "#" ? "noopener noreferrer" : undefined}
              style={{
                fontFamily: "var(--font-space), 'Space Grotesk', sans-serif",
                fontSize: 11,
                fontWeight: 500,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--text)",
                textDecoration: "underline",
                textDecorationColor: "var(--border)",
                textUnderlineOffset: 3,
              }}
            >
              {s.label}
            </a>
          ))}
        </div>
      </SlideReveal>

      {/* Footer */}
      <SlideReveal delay={0.4}>
        <div
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: 16,
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-space), 'Space Grotesk', sans-serif",
              fontSize: 9,
              fontWeight: 400,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "var(--muted)",
            }}
          >
            © Rohith Raju
          </span>
        </div>
      </SlideReveal>
    </div>
  );
}
