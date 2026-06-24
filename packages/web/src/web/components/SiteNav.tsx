import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Wind } from "lucide-react";
import { BRAND, NAV_LINKS } from "../lib/config";
import type { Theme } from "../lib/themes";

export default function SiteNav({ theme }: { theme: Theme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          background: scrolled
            ? `rgba(2,6,23,0.92)`
            : "transparent",
          borderBottom: scrolled
            ? `1px solid rgba(${theme.accentRgb},0.12)`
            : "1px solid transparent",
          transition: "all 0.3s ease",
        }}
      >
        <div style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentDark})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 0 16px rgba(${theme.accentRgb},0.4)`,
            }}>
              <Wind size={18} color="#fff" strokeWidth={2} />
            </div>
            <div>
              <div style={{
                fontSize: 16,
                fontWeight: 800,
                color: theme.text,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
              }}>
                {BRAND.name}
              </div>
              <div style={{
                fontSize: 9,
                color: theme.accent,
                letterSpacing: "0.08em",
                fontFamily: "monospace",
                textTransform: "uppercase",
              }}>
                {BRAND.serviceArea}
              </div>
            </div>
          </div>

          {/* Desktop nav links */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            // Hidden on small screens via media query workaround
          }} className="hidden-mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  padding: "8px 14px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 500,
                  color: theme.textMuted,
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = theme.text;
                  (e.target as HTMLElement).style.background = `rgba(${theme.accentRgb},0.08)`;
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = theme.textMuted;
                  (e.target as HTMLElement).style.background = "transparent";
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Phone + CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <a
              href={`tel:${BRAND.phone}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "8px 14px",
                borderRadius: 10,
                border: `1px solid rgba(${theme.accentRgb},0.2)`,
                background: `rgba(${theme.accentRgb},0.06)`,
                color: theme.accent,
                textDecoration: "none",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.01em",
                whiteSpace: "nowrap",
              }}
            >
              <Phone size={12} />
              {BRAND.phone}
            </a>

            <button
              onClick={() => setOpen(!open)}
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                border: `1px solid rgba(${theme.accentRgb},0.15)`,
                background: `rgba(${theme.accentRgb},0.06)`,
                color: theme.text,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              className="show-mobile"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            style={{
              position: "fixed",
              top: 68,
              left: 0,
              right: 0,
              zIndex: 99,
              background: `rgba(2,6,23,0.97)`,
              backdropFilter: "blur(20px)",
              borderBottom: `1px solid rgba(${theme.accentRgb},0.12)`,
              padding: "12px 24px 20px",
            }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => setOpen(false)}
                style={{
                  display: "block",
                  padding: "14px 0",
                  fontSize: 16,
                  fontWeight: 600,
                  color: theme.text,
                  textDecoration: "none",
                  borderBottom: `1px solid rgba(${theme.accentRgb},0.06)`,
                }}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
