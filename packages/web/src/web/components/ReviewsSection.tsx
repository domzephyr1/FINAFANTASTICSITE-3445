import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { REVIEWS, BRAND } from "../lib/config";
import type { Theme } from "../lib/themes";

const SOURCE_COLORS: Record<string, string> = {
  Google: "#4285F4",
  Angi: "#FF6B35",
  BBB: "#0066CC",
};

export default function ReviewsSection({ theme }: { theme: Theme }) {
  return (
    <section id="reviews" style={{
      padding: "100px 24px",
      background: theme.bg,
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 1,
        background: `linear-gradient(90deg, transparent, rgba(${theme.accentRgb},0.3), transparent)`,
      }} />

      {/* BG orb */}
      <div style={{
        position: "absolute",
        bottom: -200,
        left: "50%",
        transform: "translateX(-50%)",
        width: 800,
        height: 400,
        borderRadius: "50%",
        background: `radial-gradient(ellipse at center, rgba(${theme.accentRgb},0.06) 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          style={{ textAlign: "center", marginBottom: 24 }}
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
            Customer Reviews
          </div>
          <h2 style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 900,
            color: theme.text,
            letterSpacing: "-0.04em",
            margin: "0 0 12px",
          }}>
            Real Reviews. Real Neighbors.
          </h2>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 3 }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} color="#f59e0b" fill="#f59e0b" />
              ))}
            </div>
            <span style={{ fontSize: 22, fontWeight: 800, color: theme.text, letterSpacing: "-0.03em" }}>
              {BRAND.avgRating}
            </span>
            <span style={{ fontSize: 14, color: theme.textMuted }}>
              from {BRAND.reviewCount.toLocaleString()} verified reviews
            </span>
          </div>
        </motion.div>

        {/* Source badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 12,
            marginBottom: 60,
            flexWrap: "wrap",
          }}
        >
          {Object.entries(SOURCE_COLORS).map(([source, color]) => (
            <div key={source} style={{
              padding: "6px 16px",
              borderRadius: 20,
              border: `1px solid ${color}30`,
              background: `${color}0d`,
              fontSize: 11,
              fontWeight: 700,
              color,
              letterSpacing: "0.04em",
            }}>
              {source} Reviews
            </div>
          ))}
        </motion.div>

        {/* Reviews grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: 20,
        }}>
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: i * 0.07 }}
              style={{
                padding: "24px",
                borderRadius: 20,
                border: `1px solid rgba(${theme.accentRgb},0.12)`,
                background: `rgba(${theme.accentRgb},0.03)`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <Quote
                size={40}
                color={`rgba(${theme.accentRgb},0.08)`}
                style={{ position: "absolute", top: 16, right: 16 }}
              />

              {/* Stars */}
              <div style={{ display: "flex", gap: 2, marginBottom: 14 }}>
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={13} color="#f59e0b" fill="#f59e0b" />
                ))}
              </div>

              <p style={{
                fontSize: 14,
                color: theme.text,
                lineHeight: 1.65,
                margin: "0 0 20px",
                fontStyle: "italic",
                opacity: 0.9,
              }}>
                "{review.text}"
              </p>

              {/* Reviewer */}
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  background: `rgba(${theme.accentRgb},0.12)`,
                  border: `1px solid rgba(${theme.accentRgb},0.2)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  fontWeight: 700,
                  color: theme.accent,
                  flexShrink: 0,
                }}>
                  {review.avatar}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: theme.text, letterSpacing: "-0.01em" }}>
                    {review.name}
                  </div>
                  <div style={{ fontSize: 11, color: theme.textMuted }}>
                    {(review as any).neighborhood ?? review.location} · {review.date}
                  </div>
                </div>
                <div style={{
                  marginLeft: "auto",
                  fontSize: 10,
                  fontWeight: 700,
                  color: SOURCE_COLORS[review.source] || theme.accent,
                  background: `${SOURCE_COLORS[review.source] || theme.accent}15`,
                  border: `1px solid ${SOURCE_COLORS[review.source] || theme.accent}30`,
                  borderRadius: 20,
                  padding: "3px 8px",
                }}>
                  {review.source}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
