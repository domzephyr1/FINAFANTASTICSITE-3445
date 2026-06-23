import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { User, MapPin, Phone, ChevronRight, CheckCircle2, Tag } from "lucide-react";
import type { Theme } from "../lib/themes";

interface Props {
  theme: Theme;
  isVisible: boolean;
  focusTrigger: number;
}

function AnimatedCounter({ target, duration = 1200 }: { target: number; duration?: number }) {
  const [val, setVal] = useState(149);
  useEffect(() => {
    const start = 149;
    const end = target;
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(elapsed / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - pct, 3);
      setVal(Math.round(start + (end - start) * eased));
      if (pct < 1) requestAnimationFrame(tick);
    };
    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return <>{val}</>;
}

export default function IntakeWizard({ theme, isVisible, focusTrigger }: Props) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", zip: "", phone: "" });
  const [showInvoice, setShowInvoice] = useState(false);
  const [stampVisible, setStampVisible] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isVisible && focusTrigger > 0) {
      if (step === 1) nameRef.current?.focus();
      else if (step === 2) phoneRef.current?.focus();
    }
  }, [focusTrigger, isVisible, step]);

  const nextStep = () => {
    if (step < 3) {
      setStep((s) => s + 1);
      if (step === 2) {
        setTimeout(() => {
          setShowInvoice(true);
          setTimeout(() => setStampVisible(true), 600);
        }, 200);
      }
    }
  };

  const inputStyle = (focused = false): React.CSSProperties => ({
    width: "100%",
    height: 52,
    borderRadius: 12,
    border: `1px solid ${focused ? theme.accent : `rgba(${theme.accentRgb},0.2)`}`,
    background: `rgba(${theme.accentRgb},0.04)`,
    color: theme.text,
    fontSize: 14,
    fontWeight: 500,
    padding: "0 14px 0 40px",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
    fontFamily: "inherit",
  });

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      style={{
        margin: "0 16px 12px",
        borderRadius: 16,
        border: `1px solid rgba(${theme.accentRgb},0.2)`,
        background: theme.glass,
        backdropFilter: "blur(12px)",
        overflow: "hidden",
      }}
    >
      <div style={{ padding: "14px 14px 16px" }}>
        {/* Step indicator */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 16,
        }}>
          {[1, 2, 3].map((s) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <motion.div
                animate={{
                  background: s <= step
                    ? `linear-gradient(135deg, ${theme.accent}, ${theme.accentDark})`
                    : `rgba(${theme.accentRgb},0.1)`,
                  boxShadow: s === step ? `0 0 12px rgba(${theme.accentRgb},0.4)` : "none",
                }}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 10,
                  fontWeight: 700,
                  color: s <= step ? "#fff" : theme.textMuted,
                  border: `1px solid ${s <= step ? theme.accent : `rgba(${theme.accentRgb},0.2)`}`,
                  flexShrink: 0,
                  transition: "all 0.3s ease",
                }}
              >
                {s < step ? <CheckCircle2 size={12} /> : s}
              </motion.div>
              {s < 3 && (
                <div style={{
                  height: 1,
                  flex: 1,
                  minWidth: 20,
                  background: s < step
                    ? `linear-gradient(90deg, ${theme.accent}, rgba(${theme.accentRgb},0.3))`
                    : `rgba(${theme.accentRgb},0.12)`,
                  transition: "background 0.3s",
                }} />
              )}
            </div>
          ))}
          <div style={{ marginLeft: "auto", fontSize: 9, color: theme.textMuted, fontFamily: "monospace", letterSpacing: "0.06em" }}>
            STEP {step}/3
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Identity */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: theme.text, marginBottom: 4, letterSpacing: "-0.02em" }}>
                Confirm your service area
              </div>
              <div style={{ fontSize: 10, color: theme.textMuted, marginBottom: 14 }}>
                Verifying your $100 postcard credit eligibility
              </div>

              <div style={{ marginBottom: 10, position: "relative" }}>
                <User size={14} color={theme.accent} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                <input
                  ref={nameRef}
                  type="text"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  style={inputStyle()}
                />
              </div>

              <div style={{ marginBottom: 14, position: "relative" }}>
                <MapPin size={14} color={theme.accent} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Zip Code"
                  maxLength={5}
                  value={form.zip}
                  onChange={(e) => setForm((f) => ({ ...f, zip: e.target.value.replace(/\D/g, "") }))}
                  style={inputStyle()}
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                disabled={!form.name || form.zip.length < 5}
                style={{
                  width: "100%",
                  height: 52,
                  borderRadius: 12,
                  border: "none",
                  background: form.name && form.zip.length >= 5
                    ? `linear-gradient(135deg, ${theme.accent}, ${theme.accentDark})`
                    : `rgba(${theme.accentRgb},0.15)`,
                  color: form.name && form.zip.length >= 5 ? "#fff" : theme.textMuted,
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: form.name && form.zip.length >= 5 ? "pointer" : "not-allowed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  letterSpacing: "-0.01em",
                  boxShadow: form.name && form.zip.length >= 5 ? `0 0 24px rgba(${theme.accentRgb},0.35)` : "none",
                  transition: "all 0.2s ease",
                  fontFamily: "inherit",
                }}
              >
                Verify My Credit
                <ChevronRight size={14} />
              </motion.button>
            </motion.div>
          )}

          {/* Step 2: Phone */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: theme.text, marginBottom: 4, letterSpacing: "-0.02em" }}>
                Lock in your slot
              </div>
              <div style={{ fontSize: 10, color: theme.textMuted, marginBottom: 14 }}>
                Tech notification sent to this number when confirmed
              </div>

              <div style={{ marginBottom: 14, position: "relative" }}>
                <Phone size={14} color={theme.accent} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                <input
                  ref={phoneRef}
                  type="tel"
                  placeholder="(555) 000-0000"
                  value={form.phone}
                  onChange={(e) => {
                    const raw = e.target.value.replace(/\D/g, "");
                    let formatted = raw;
                    if (raw.length >= 3 && raw.length <= 6) formatted = `(${raw.slice(0, 3)}) ${raw.slice(3)}`;
                    else if (raw.length > 6) formatted = `(${raw.slice(0, 3)}) ${raw.slice(3, 6)}-${raw.slice(6, 10)}`;
                    setForm((f) => ({ ...f, phone: formatted }));
                  }}
                  style={inputStyle()}
                />
              </div>

              <div style={{
                background: `rgba(${theme.accentRgb},0.06)`,
                border: `1px solid rgba(${theme.accentRgb},0.12)`,
                borderRadius: 8,
                padding: "8px 12px",
                marginBottom: 14,
              }}>
                <div style={{ fontSize: 9, color: theme.textMuted, lineHeight: 1.5 }}>
                  By submitting, you authorize a single tech-dispatch call/text. No spam, ever. Cancel anytime.
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                disabled={form.phone.replace(/\D/g, "").length < 10}
                style={{
                  width: "100%",
                  height: 52,
                  borderRadius: 12,
                  border: "none",
                  background: form.phone.replace(/\D/g, "").length >= 10
                    ? `linear-gradient(135deg, ${theme.accent}, ${theme.accentDark})`
                    : `rgba(${theme.accentRgb},0.15)`,
                  color: form.phone.replace(/\D/g, "").length >= 10 ? "#fff" : theme.textMuted,
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: form.phone.replace(/\D/g, "").length >= 10 ? "pointer" : "not-allowed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  letterSpacing: "-0.01em",
                  boxShadow: form.phone.replace(/\D/g, "").length >= 10 ? `0 0 24px rgba(${theme.accentRgb},0.35)` : "none",
                  transition: "all 0.2s ease",
                  fontFamily: "inherit",
                }}
              >
                Confirm My $49 Rate
                <ChevronRight size={14} />
              </motion.button>
            </motion.div>
          )}

          {/* Step 3: Invoice Reveal */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: theme.text, marginBottom: 2, letterSpacing: "-0.02em" }}>
                Your Service Invoice
              </div>
              <div style={{ fontSize: 10, color: theme.textMuted, marginBottom: 14 }}>
                Promo applied · Slot reserved for {form.name.split(" ")[0] || "you"}
              </div>

              {showInvoice && (
                <div>
                  {/* Invoice rows */}
                  {[
                    { label: "HVAC Diagnostic Service", value: "$149.00", delay: 0.1, strike: true },
                    { label: "Service Call", value: "$0.00", delay: 0.2, strike: false, muted: true },
                    { label: "Labor (First Hour)", value: "$0.00", delay: 0.3, strike: false, muted: true },
                  ].map((row, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: row.delay, duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "6px 0",
                        borderBottom: `1px solid rgba(${theme.accentRgb},0.06)`,
                      }}
                    >
                      <span style={{
                        fontSize: 10,
                        color: row.muted ? theme.textMuted : theme.text,
                        textDecoration: row.strike ? "line-through" : "none",
                        opacity: row.strike ? 0.6 : 1,
                      }}>
                        {row.label}
                      </span>
                      <span style={{
                        fontSize: 10,
                        fontFamily: "monospace",
                        color: row.strike ? theme.textMuted : theme.textMuted,
                        textDecoration: row.strike ? "line-through" : "none",
                        opacity: row.strike ? 0.5 : 1,
                      }}>
                        {row.value}
                      </span>
                    </motion.div>
                  ))}

                  {/* Promo stamp */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.3, rotate: -12 }}
                    animate={{ opacity: stampVisible ? 1 : 0, scale: stampVisible ? 1 : 0.3, rotate: stampVisible ? -4 : -12 }}
                    transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "8px 0",
                      borderBottom: `1px solid rgba(${theme.accentRgb},0.1)`,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <Tag size={12} color={theme.accentLight} />
                      <span style={{ fontSize: 10, color: theme.accentLight, fontWeight: 700 }}>
                        Postcard Promo Stamp
                      </span>
                    </div>
                    <span style={{
                      fontSize: 11,
                      fontWeight: 800,
                      color: theme.accentLight,
                      fontFamily: "monospace",
                      textShadow: `0 0 8px rgba(${theme.accentRgb},0.6)`,
                    }}>
                      −$100.00
                    </span>
                  </motion.div>

                  {/* Final price */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: stampVisible ? 1 : 0, y: stampVisible ? 0 : 10 }}
                    transition={{ delay: 0.3, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 14px",
                      marginTop: 12,
                      borderRadius: 14,
                      background: `linear-gradient(135deg, rgba(${theme.accentRgb},0.12), rgba(${theme.accentRgb},0.05))`,
                      border: `1px solid rgba(${theme.accentRgb},0.25)`,
                      boxShadow: `0 0 32px rgba(${theme.accentRgb},0.15)`,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 9, color: theme.textMuted, letterSpacing: "0.08em", marginBottom: 2 }}>
                        DUE AT SERVICE
                      </div>
                      <div style={{ fontSize: 10, color: theme.accent, fontWeight: 600 }}>
                        Credit verified ✓
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{
                        fontSize: 36,
                        fontWeight: 900,
                        color: theme.accentLight,
                        letterSpacing: "-0.04em",
                        lineHeight: 1,
                        fontFamily: "'Inter', sans-serif",
                        textShadow: `0 0 24px rgba(${theme.accentRgb},0.5)`,
                      }}>
                        $<AnimatedCounter target={49} />
                      </div>
                      <div style={{ fontSize: 9, color: theme.textMuted, marginTop: 2 }}>
                        (reg. $149)
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: stampVisible ? 1 : 0 }}
                    transition={{ delay: 0.6 }}
                    style={{
                      marginTop: 12,
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "10px 12px",
                      borderRadius: 10,
                      background: `rgba(${theme.accentRgb},0.06)`,
                      border: `1px solid rgba(${theme.accentRgb},0.12)`,
                    }}
                  >
                    <CheckCircle2 size={14} color={theme.accentLight} />
                    <span style={{ fontSize: 10, color: theme.text, fontWeight: 600 }}>
                      Slot reserved · Tech dispatching upon confirm
                    </span>
                  </motion.div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
