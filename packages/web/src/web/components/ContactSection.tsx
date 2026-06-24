import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { BRAND } from "../lib/config";
import type { Theme } from "../lib/themes";
import { useState } from "react";

export default function ContactSection({ theme }: { theme: Theme }) {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" style={{
      padding: "100px 24px",
      background: theme.bg,
      position: "relative",
    }}>
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
        height: 1,
        background: `linear-gradient(90deg, transparent, rgba(${theme.accentRgb},0.3), transparent)`,
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          style={{ textAlign: "center", marginBottom: 60 }}
        >
          <div style={{
            display: "inline-block",
            fontSize: 10, fontWeight: 700,
            color: theme.accent,
            letterSpacing: "0.12em", textTransform: "uppercase",
            fontFamily: "monospace",
            background: `rgba(${theme.accentRgb},0.08)`,
            border: `1px solid rgba(${theme.accentRgb},0.16)`,
            borderRadius: 20, padding: "5px 14px", marginBottom: 16,
          }}>
            Get In Touch
          </div>
          <h2 style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 900, color: theme.text,
            letterSpacing: "-0.04em", margin: "0 0 12px",
          }}>
            Ready to Get Started?
          </h2>
          <p style={{ fontSize: 15, color: theme.textMuted, maxWidth: 440, margin: "0 auto" }}>
            Same-day response. Real people. No call centers.
          </p>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 48,
        }} className="financing-grid">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 32 }}>
              {[
                { icon: Phone, label: "Phone", value: BRAND.phone, href: `tel:${BRAND.phone}` },
                { icon: Mail, label: "Email", value: BRAND.email, href: `mailto:${BRAND.email}` },
                { icon: MapPin, label: "Address", value: BRAND.address, href: "#" },
                { icon: Clock, label: "Hours", value: "Mon–Sat 7am–8pm · Emergency 24/7", href: "#" },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                    padding: "18px 20px",
                    borderRadius: 14,
                    border: `1px solid rgba(${theme.accentRgb},0.12)`,
                    background: `rgba(${theme.accentRgb},0.03)`,
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = `rgba(${theme.accentRgb},0.25)`;
                    (e.currentTarget as HTMLElement).style.background = `rgba(${theme.accentRgb},0.06)`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = `rgba(${theme.accentRgb},0.12)`;
                    (e.currentTarget as HTMLElement).style.background = `rgba(${theme.accentRgb},0.03)`;
                  }}
                >
                  <div style={{
                    width: 40, height: 40,
                    borderRadius: 11,
                    background: `rgba(${theme.accentRgb},0.1)`,
                    border: `1px solid rgba(${theme.accentRgb},0.15)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <Icon size={17} color={theme.accent} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: theme.textMuted, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>
                      {label}
                    </div>
                    <div style={{ fontSize: 14, color: theme.text, fontWeight: 500, lineHeight: 1.4 }}>
                      {value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Emergency CTA */}
            <div style={{
              padding: "20px 22px",
              borderRadius: 16,
              border: "1px solid rgba(239,68,68,0.25)",
              background: "rgba(239,68,68,0.05)",
            }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#ef4444", marginBottom: 6 }}>
                🚨 Emergency? Call Now.
              </div>
              <div style={{ fontSize: 12, color: theme.textMuted, lineHeight: 1.5, marginBottom: 14 }}>
                AC down on a hot Texas night? We dispatch 24/7, 365 days a year.
              </div>
              <a
                href={`tel:${BRAND.phone}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 18px",
                  borderRadius: 10,
                  background: "#ef4444",
                  color: "#fff",
                  fontSize: 13,
                  fontWeight: 800,
                  textDecoration: "none",
                  boxShadow: "0 0 20px rgba(239,68,68,0.35)",
                }}
              >
                <Phone size={13} />
                {BRAND.phone}
              </a>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  height: "100%",
                  minHeight: 320,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  padding: 32,
                  borderRadius: 20,
                  border: `1px solid rgba(${theme.accentRgb},0.2)`,
                  background: `rgba(${theme.accentRgb},0.04)`,
                }}
              >
                <div style={{
                  width: 64, height: 64,
                  borderRadius: "50%",
                  background: `rgba(${theme.accentRgb},0.12)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 20,
                }}>
                  <Send size={28} color={theme.accentLight} />
                </div>
                <div style={{ fontSize: 20, fontWeight: 800, color: theme.text, letterSpacing: "-0.03em", marginBottom: 8 }}>
                  Message Received!
                </div>
                <div style={{ fontSize: 13, color: theme.textMuted, lineHeight: 1.6 }}>
                  We'll reach out within 30 minutes during business hours. For emergencies, please call directly.
                </div>
              </motion.div>
            ) : (
              <div style={{
                padding: "28px",
                borderRadius: 20,
                border: `1px solid rgba(${theme.accentRgb},0.14)`,
                background: `rgba(${theme.accentRgb},0.03)`,
              }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: theme.text, marginBottom: 20, letterSpacing: "-0.02em" }}>
                  Send Us a Message
                </div>

                {[
                  { placeholder: "Full Name", type: "text" },
                  { placeholder: "Phone Number", type: "tel" },
                  { placeholder: "Email Address", type: "email" },
                  { placeholder: "Service Needed (e.g. AC Repair, New Install)", type: "text" },
                ].map((f, i) => (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      style={{
                        width: "100%",
                        height: 50,
                        borderRadius: 11,
                        border: `1px solid rgba(${theme.accentRgb},0.18)`,
                        background: `rgba(${theme.accentRgb},0.04)`,
                        color: theme.text,
                        fontSize: 14,
                        padding: "0 16px",
                        outline: "none",
                        boxSizing: "border-box",
                        fontFamily: "inherit",
                        transition: "border-color 0.2s",
                      }}
                    />
                  </div>
                ))}

                <textarea
                  placeholder="Tell us what's going on (optional)"
                  rows={3}
                  style={{
                    width: "100%",
                    borderRadius: 11,
                    border: `1px solid rgba(${theme.accentRgb},0.18)`,
                    background: `rgba(${theme.accentRgb},0.04)`,
                    color: theme.text,
                    fontSize: 14,
                    padding: "12px 16px",
                    outline: "none",
                    boxSizing: "border-box",
                    fontFamily: "inherit",
                    resize: "vertical",
                    marginBottom: 14,
                  }}
                />

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSent(true)}
                  style={{
                    width: "100%",
                    height: 54,
                    borderRadius: 12,
                    border: "none",
                    background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentDark})`,
                    color: "#fff",
                    fontSize: 14,
                    fontWeight: 800,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    boxShadow: `0 0 24px rgba(${theme.accentRgb},0.35)`,
                    fontFamily: "inherit",
                    letterSpacing: "-0.01em",
                  }}
                >
                  <Send size={15} />
                  Send Message
                </motion.button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
