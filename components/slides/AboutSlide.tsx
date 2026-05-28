"use client";

import { ClipReveal } from "@/components/ui/ClipReveal";
import { SlideReveal } from "@/components/ui/SlideReveal";
import { ScribbleUnderline } from "@/components/ui/ScribbleUnderline";
import { AsciiAvatar } from "@/components/ui/AsciiAvatar";
import { HighlightReveal } from "@/components/ui/HighlightReveal";

const paragraphs = [
  "Graduated from Arizona State in May 2026 with an M.S. in Data Science, Analytics and Engineering (GPA 3.77). **I build things that turn spreadsheets into something closer to a fortune-telling globe.** Computer vision, agentic LLM systems, and the infrastructure that actually gets models out of notebooks and into production.",
  "Right now I'm building document-intelligence pipelines for pharmaceutical compliance on an AI externship. OCR, PyMuPDF parsing, and a **chunk-tuned RAG system** on LlamaIndex with Mistral and Phi-2. The kind of work where a misconfigured chunk size quietly breaks everything.",
  "Spent the capstone building a computer vision system for semiconductor wafer defect detection. Custom ViT and ResNet-18 ensemble with semi-supervised pseudo-labeling over **638K unlabeled wafer maps**, landing at **0.9749 macro F1** across nine defect classes. The kind of number that actually means something on the floor of a fab.",
];

function renderPara(text: string, paraIndex: number) {
  let boldCount = 0;
  return text.split(/\*\*(.*?)\*\*/g).map((part, i) => {
    if (i % 2 === 1) {
      const idx = boldCount++;
      return (
        <HighlightReveal key={i} delay={500 + paraIndex * 200 + idx * 160}>
          {part}
        </HighlightReveal>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function AboutSlide() {
  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        padding: "clamp(32px, 4vw, 56px) clamp(28px, 4vw, 60px)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 56,
          width: "100%",
          alignItems: "center",
        }}
      >
        {/* Left column — avatar + heading */}
        <div>
          <SlideReveal delay={0} fromY={6} style={{ marginBottom: 16 }}>
            <AsciiAvatar />
          </SlideReveal>
          <ClipReveal delay={0.05} duration={0.7}>
            <h2
              style={{
                fontFamily:
                  "-apple-system, 'Helvetica Neue', 'Arial Black', Helvetica, sans-serif",
                fontSize: "clamp(52px, 8vw, 108px)",
                fontWeight: 900,
                letterSpacing: "-0.04em",
                lineHeight: 0.9,
                color: "var(--text)",
              }}
            >
              About
            </h2>
          </ClipReveal>
          <ClipReveal delay={0.14} duration={0.7}>
            <h2
              style={{
                fontFamily:
                  "-apple-system, 'Helvetica Neue', 'Arial Black', Helvetica, sans-serif",
                fontSize: "clamp(52px, 8vw, 108px)",
                fontWeight: 900,
                letterSpacing: "-0.04em",
                lineHeight: 0.9,
                color: "var(--text)",
              }}
            >
              me.
            </h2>
          </ClipReveal>
          <ScribbleUnderline maxWidth={200} />
          <SlideReveal delay={0.28} fromY={8} style={{ marginTop: 16 }}>
            <span
              style={{
                fontFamily: "var(--font-homemade), cursive",
                fontSize: "clamp(13px, 1.2vw, 16px)",
                color: "var(--red)",
                display: "block",
              }}
            >
              M.S. Data Science / ASU · 2026
            </span>
          </SlideReveal>
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {paragraphs.map((para, i) => (
            <SlideReveal key={i} delay={0.12 + i * 0.07} fromY={10}>
              <p
                style={{
                  fontFamily: "var(--font-space), 'Space Grotesk', sans-serif",
                  fontSize: "clamp(13px, 1.15vw, 15px)",
                  fontWeight: 400,
                  color: "var(--muted)",
                  lineHeight: 1.75,
                }}
              >
                {renderPara(para, i)}
              </p>
            </SlideReveal>
          ))}

          <SlideReveal delay={0.33} fromY={8}>
            <a
              href="/resume.pdf"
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
                transition: "color 0.2s",
                display: "inline-block",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLAnchorElement).style.color = "var(--red)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLAnchorElement).style.color = "var(--text)";
              }}
            >
              Resume ↗
            </a>
          </SlideReveal>
        </div>
      </div>
    </div>
  );
}
