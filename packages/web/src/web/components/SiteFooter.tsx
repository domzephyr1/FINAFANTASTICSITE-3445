import { motion } from "framer-motion";
import { Wind, Phone, Mail, MapPin, Star, Shield, Clock } from "lucide-react";
import { Theme } from "../hooks/useTheme";
import { BRAND } from "../lib/config";

export default function SiteFooter({ theme }: { theme: Theme }) {
  const links = {
    Services: ["AC Repair", "Heating Systems", "Air Quality", "Maintenance Plans", "Smart Thermostats"],
    Company: ["About Us", "Our Technicians", "Reviews", "Financing", "Blog"],
    Legal: ["Privacy Policy", "Terms of Service", "Licensing", "Insurance"],
  };

  return (
    <footer
      style={{
        background: `rgba(${theme.accentRgb},0.03)`,
        borderTop: `1px solid rgba(${theme.accentRgb},0.1)`,
        padding: "32px 20px 20px",
      }}
    >
      {/* Trust badges row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{
          display: "flex",
          gap: 8,
          marginBottom: 28,
          flexWrap: "wrap",
        }}
      >
        {[
          { icon: Star, label: "4.9★ Rating", sub: "1,200+ reviews" },
          { icon: Shield, label: "Licensed & Insured", sub: "TX Lic #12345" },
          { icon: Clock, label: "24/7 Emergency", sub: "Same-day dispatch" },
        ].map(({ icon: Icon, label, sub }) => (
          <div
            key={label}
            style={{
              flex: "1 1 120px",
              background: `rgba(${theme.accentRgb},0.06)`,
              border: `1px solid rgba(${theme.accentRgb},0.12)`,
              borderRadius: 10,
              padding: "10px 12px",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Icon size={14} color={theme.accent} />
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: theme.text }}>{label}</div>
              <div style={{ fontSize: 9, color: theme.textMuted }}>{sub}</div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Brand + contact */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <div style={{
            width: 28,
            height: 28,
            borderRadius: 8,
            background: `rgba(${theme.accentRgb},0.15)`,
            border: `1px solid rgba(${theme.accentRgb},0.25)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <Wind size={14} color={theme.accent} />
          </div>
          <span style={{ fontSize: 13, fontWeight: 800, color: theme.text, letterSpacing: "-0.02em" }}>
            {BRAND.name}
          </span>
        </div>
        <p style={{ fontSize: 10, color: theme.textMuted, lineHeight: 1.6, margin: "0 0 14px" }}>
          Southeast Texas's most trusted HVAC specialists. Serving Beaumont, Port Arthur, Orange, and surrounding communities since 2009.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            { icon: Phone, text: BRAND.phone, href: `tel:${BRAND.phone}` },
            { icon: Mail, text: BRAND.email, href: `mailto:${BRAND.email}` },
            { icon: MapPin, text: BRAND.address, href: "#" },
          ].map(({ icon: Icon, text, href }) => (
            <a
              key={text}
              href={href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                textDecoration: "none",
                color: theme.textMuted,
                fontSize: 10,
              }}
            >
              <Icon size={12} color={theme.accent} />
              <span>{text}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Link columns */}
      <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
        {Object.entries(links).map(([category, items]) => (
          <div key={category} style={{ flex: "1 1 100px" }}>
            <div style={{
              fontSize: 9,
              fontWeight: 800,
              color: theme.accent,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}>
              {category}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {items.map((item) => (
                <a
                  key={item}
                  href="#"
                  style={{
                    fontSize: 10,
                    color: theme.textMuted,
                    textDecoration: "none",
                    lineHeight: 1.3,
                  }}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div style={{
        paddingTop: 16,
        borderTop: `1px solid rgba(${theme.accentRgb},0.08)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 8,
      }}>
        <span style={{ fontSize: 9, color: theme.textMuted }}>
          © 2025 {BRAND.name}. All rights reserved.
        </span>
        <span style={{
          fontSize: 9,
          color: `rgba(${theme.accentRgb},0.5)`,
          fontFamily: "monospace",
          letterSpacing: "0.08em",
        }}>
          v2.4.1 · TX HVAC Lic #12345
        </span>
      </div>
    </footer>
  );
}
