import { motion } from "framer-motion";
import { Clock, ShieldCheck, Award, Star, DollarSign, RotateCcw } from "lucide-react";
import { VALUE_PROPS, TEAM, BRAND } from "../lib/config";
import type { Theme } from "../lib/themes";

const ICONS: Record<string, React.ComponentType<{size:number,color:string,strokeWidth?:number}>> = {
  Clock, ShieldCheck, Award, Star, DollarSign, RotateCcw,
};

export default function TrustSection({ theme }: { theme: Theme }) {
  return (
    <section id="about" style={{
      padding: "100px 24px",
      background: `linear-gradient(180deg, ${theme.bg} 0%, ${theme.bgSecondary} 50%, ${theme.bg} 100%)`,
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

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          style={{ textAlign: "center", marginBottom: 60 }}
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
            Why Fantastic HVAC
          </div>
          <h2 style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 900,
            color: theme.text,
            letterSpacing: "-0.04em",
            margin: "0 0 16px",
          }}>
            {BRAND.yearsInBusiness} Years. {(BRAND.jobsCompleted/1000).toFixed(0)}k+ Jobs. <br />
            <span style={{ color: theme.accentLight }}>Zero Compromises.</span>
          </h2>
        </motion.div>

        {/* Value props grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 16,
          marginBottom: 80,
        }}>
          {VALUE_PROPS.map((vp, i) => {
            const Icon = ICONS[vp.icon];
            return (
              <motion.div
                key={vp.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.23, 1, 0.32, 1] }}
                style={{
                  padding: "20px 22px",
                  borderRadius: 16,
                  border: `1px solid rgba(${theme.accentRgb},0.12)`,
                  background: `rgba(${theme.accentRgb},0.03)`,
                  display: "flex",
                  gap: 16,
                  alignItems: "flex-start",
                }}
              >
                <div style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: `rgba(${theme.accentRgb},0.1)`,
                  border: `1px solid rgba(${theme.accentRgb},0.15)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <Icon size={18} color={theme.accent} strokeWidth={1.5} />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: theme.text, marginBottom: 4, letterSpacing: "-0.02em" }}>
                    {vp.title}
                  </div>
                  <div style={{ fontSize: 12, color: theme.textMuted, lineHeight: 1.55 }}>
                    {vp.desc}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Truck / in-the-field photo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          style={{
            borderRadius: 24,
            overflow: "hidden",
            marginBottom: 72,
            position: "relative",
            aspectRatio: "21/7",
          }}
        >
          <img
            src="/truck.png"
            alt="Fantastic HVAC service truck in Beaumont CA"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
          <div style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, rgba(2,6,23,0.75) 0%, rgba(2,6,23,0.1) 60%, transparent 100%)",
          }} />
          <div style={{ position: "absolute", left: 36, top: "50%", transform: "translateY(-50%)" }}>
            <div style={{
              fontSize: 11,
              fontWeight: 700,
              color: theme.accent,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontFamily: "monospace",
              marginBottom: 8,
            }}>
              Serving Beaumont & the Inland Empire
            </div>
            <div style={{
              fontSize: "clamp(20px, 3vw, 32px)",
              fontWeight: 900,
              color: "#fff",
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
            }}>
              On the Road.<br />Ready for Your Call.
            </div>
          </div>
        </motion.div>

        {/* Team section */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          style={{ textAlign: "center", marginBottom: 40 }}
        >
          <h3 style={{
            fontSize: 28,
            fontWeight: 800,
            color: theme.text,
            letterSpacing: "-0.03em",
            margin: "0 0 8px",
          }}>
            Meet the Team
          </h3>
          <p style={{ fontSize: 14, color: theme.textMuted }}>
            Factory-certified technicians. Real people who answer the phone.
          </p>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 20,
          maxWidth: 860,
          margin: "0 auto",
        }}>
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
              style={{
                padding: "24px",
                borderRadius: 20,
                border: `1px solid rgba(${theme.accentRgb},0.14)`,
                background: `rgba(${theme.accentRgb},0.03)`,
                textAlign: "center",
              }}
            >
              {/* Avatar — real photo */}
              <div style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                border: `2px solid ${member.color}55`,
                overflow: "hidden",
                margin: "0 auto 16px",
                boxShadow: `0 0 20px ${member.color}30`,
                background: `linear-gradient(135deg, ${member.color}22, ${member.color}08)`,
              }}>
                {(member as any).photo ? (
                  <img
                    src={(member as any).photo}
                    alt={member.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    onError={(e) => {
                      // Fallback to initials if photo fails
                      const el = e.currentTarget;
                      el.style.display = "none";
                      const parent = el.parentElement!;
                      parent.style.display = "flex";
                      parent.style.alignItems = "center";
                      parent.style.justifyContent = "center";
                      parent.style.fontSize = "22px";
                      parent.style.fontWeight = "800";
                      parent.style.color = member.color;
                      parent.textContent = member.initials;
                    }}
                  />
                ) : (
                  <div style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                    fontWeight: 800,
                    color: member.color,
                  }}>
                    {member.initials}
                  </div>
                )}
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: theme.text, marginBottom: 4, letterSpacing: "-0.02em" }}>
                {member.name}
              </div>
              <div style={{ fontSize: 12, color: theme.textMuted, marginBottom: 14 }}>
                {member.role}
              </div>
              {/* Cert badges */}
              <div style={{ display: "flex", gap: 6, justifyContent: "center", flexWrap: "wrap" }}>
                {member.certs.map((cert) => (
                  <span key={cert} style={{
                    fontSize: 9,
                    fontWeight: 700,
                    color: member.color,
                    background: `${member.color}14`,
                    border: `1px solid ${member.color}30`,
                    borderRadius: 20,
                    padding: "3px 9px",
                    letterSpacing: "0.04em",
                  }}>
                    {cert}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* License bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{
            marginTop: 48,
            padding: "16px 24px",
            borderRadius: 14,
            border: `1px solid rgba(${theme.accentRgb},0.12)`,
            background: `rgba(${theme.accentRgb},0.04)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 32,
            flexWrap: "wrap",
          }}
        >
          {[
            `TACLB License #${BRAND.licenseNumber}`,
            "Carrier Factory Authorized Dealer",
            "Trane Comfort Specialist",
            "$1M General Liability",
            "BBB Accredited A+",
          ].map((badge) => (
            <div key={badge} style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}>
              <ShieldCheck size={12} color={theme.accent} />
              <span style={{ fontSize: 11, color: theme.textMuted, fontWeight: 500 }}>{badge}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
