import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "../lib/config";
import type { Theme } from "../lib/themes";

export default function FAQSection({ theme }: { theme: Theme }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" style={{
      padding: "100px 24px",
      background: theme.bg,
      position: "relative",
    }}>
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 1,
        background: `linear-gradient(90deg, transparent, rgba(${theme.accentRgb},0.3), transparent)`,
      }} />

      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <div style={{
            display: "inline-block",
            fontSize: 10,
            fontWeight: 700,
            color: theme.accent,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            fontFamily: "monospace",
            background: `rgba(${theme.accentRgb},0.08)`,
            border: `1px solid rgba(${theme.accentRgb},0.16)`,
            borderRadius: 20,
            padding: "5px 14px",
            marginBottom: 16,
          }}>
            FAQ
          </div>
          <h2 style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 900,
            color: theme.text,
            letterSpacing: "-0.04em",
            margin: "0 0 12px",
          }}>
            Common Questions
          </h2>
          <p style={{ fontSize: 15, color: theme.textMuted }}>
            Straight answers. No runaround.
          </p>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06, ease: [0.23, 1, 0.32, 1] }}
              style={{
                borderRadius: 16,
                border: `1px solid ${open === i ? `rgba(${theme.accentRgb},0.25)` : `rgba(${theme.accentRgb},0.1)`}`,
                background: open === i ? `rgba(${theme.accentRgb},0.05)` : `rgba(${theme.accentRgb},0.02)`,
                overflow: "hidden",
                transition: "all 0.2s ease",
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%",
                  padding: "20px 22px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  minHeight: 64,
                }}
              >
                <span style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: theme.text,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.4,
                }}>
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ flexShrink: 0 }}
                >
                  <ChevronDown size={18} color={theme.accent} />
                </motion.div>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                    style={{ overflow: "hidden" }}
                  >
                    <div style={{
                      padding: "0 22px 20px",
                      fontSize: 14,
                      color: theme.textMuted,
                      lineHeight: 1.7,
                      borderTop: `1px solid rgba(${theme.accentRgb},0.08)`,
                      paddingTop: 16,
                    }}>
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
