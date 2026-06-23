import type { Theme } from "../lib/themes";

interface Props {
  children: React.ReactNode;
  theme: Theme;
}

export default function DeviceShell({ children, theme }: Props) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        padding: "32px 16px",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Device outer frame */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 520,
        }}
      >
        {/* Device chrome bezel */}
        <div
          style={{
            background: "linear-gradient(145deg, #1a1a1a 0%, #0d0d0d 40%, #1f1f1f 100%)",
            borderRadius: 52,
            padding: "14px 12px",
            boxShadow: `
              0 0 0 1px rgba(255,255,255,0.06),
              0 0 0 2px rgba(0,0,0,0.8),
              0 40px 80px rgba(0,0,0,0.9),
              0 0 120px rgba(${theme.accentRgb},0.08),
              inset 0 1px 0 rgba(255,255,255,0.08)
            `,
            position: "relative",
          }}
        >
          {/* Side buttons */}
          <div style={{
            position: "absolute",
            left: -3,
            top: 80,
            width: 3,
            height: 32,
            background: "#1a1a1a",
            borderRadius: "2px 0 0 2px",
            boxShadow: "-1px 0 0 rgba(255,255,255,0.05)",
          }} />
          <div style={{
            position: "absolute",
            left: -3,
            top: 124,
            width: 3,
            height: 56,
            background: "#1a1a1a",
            borderRadius: "2px 0 0 2px",
            boxShadow: "-1px 0 0 rgba(255,255,255,0.05)",
          }} />
          <div style={{
            position: "absolute",
            right: -3,
            top: 100,
            width: 3,
            height: 72,
            background: "#1a1a1a",
            borderRadius: "0 2px 2px 0",
            boxShadow: "1px 0 0 rgba(255,255,255,0.05)",
          }} />

          {/* Screen area */}
          <div
            style={{
              borderRadius: 42,
              overflow: "hidden",
              position: "relative",
              background: theme.bg,
            }}
          >
            {/* Notch/dynamic island */}
            <div style={{
              position: "absolute",
              top: 10,
              left: "50%",
              transform: "translateX(-50%)",
              width: 120,
              height: 28,
              background: "#000",
              borderRadius: 16,
              zIndex: 50,
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              padding: "0 10px",
              gap: 6,
            }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#1a1a1a", border: "2px solid #333" }} />
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: `rgba(${theme.accentRgb},0.6)` }} />
            </div>

            {/* Content */}
            <div style={{ paddingTop: 0 }}>
              {children}
            </div>
          </div>
        </div>

        {/* Accent glow beneath device */}
        <div style={{
          position: "absolute",
          bottom: -20,
          left: "10%",
          right: "10%",
          height: 60,
          background: `radial-gradient(ellipse at center, rgba(${theme.accentRgb},0.3) 0%, transparent 70%)`,
          filter: "blur(20px)",
          pointerEvents: "none",
        }} />
      </div>
    </div>
  );
}
