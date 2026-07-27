const name = "Rashlie Jelita Tembo";
const birthday = "27 · JULY · 2007";
const age = 19;

const logs = [
  {
    id: "001",
    tag: "FIRST OBSERVATION",
    type: "PERSONAL",
    content:
      "You carry a kind of warmth that is impossible to fake. The moment you enter a space, something shifts — the air gets lighter, conversations bloom easier. That is not a skill. That is simply who you are.",
  },
  {
    id: "002",
    tag: "CHARACTER ANALYSIS",
    type: "CONFIRMED",
    content:
      "Your kindness is not performative. You give it freely, without keeping score, without expecting anything back. In a world where that has become rare, you are a quiet reminder that genuinely beautiful souls still exist.",
  },
  {
    id: "003",
    tag: "GRATITUDE LOG",
    type: "HEARTFELT",
    content:
      "I do not take lightly the fact that I get to call you a friend. You make friendship feel like coming home — steady, warm, and real. I am grateful for you in ways words in a log entry will never fully hold.",
  },
  {
    id: "004",
    tag: "BIRTHDAY TRANSMISSION",
    type: "19 YEARS · JULY 27",
    content:
      "Happy 19th Birthday, Rashlie Jelita. 🌹 Nineteen years ago the world became softer without knowing why. Today we know why — it was you. May this year love you back the way you love everything around you. You deserve every beautiful thing. 🎂✨",
    highlight: true,
  },
];

function CornerAccents({ color }) {
  const s = (pos) => ({
    position: "absolute",
    width: 8,
    height: 8,
    ...pos,
    opacity: 0.7,
  });
  const b = `1px solid ${color}`;
  return (
    <>
      <div style={{ ...s({ top: 5, left: 5 }), borderTop: b, borderLeft: b }} />
      <div style={{ ...s({ top: 5, right: 5 }), borderTop: b, borderRight: b }} />
      <div style={{ ...s({ bottom: 5, left: 5 }), borderBottom: b, borderLeft: b }} />
      <div style={{ ...s({ bottom: 5, right: 5 }), borderBottom: b, borderRight: b }} />
    </>
  );
}

function LogCard({ log, index }) {
  const accent = log.highlight ? "#f9a8c9" : "#e8836a";
  const glowColor = log.highlight
    ? "rgba(249,168,201,0.13)"
    : "rgba(232,131,106,0.06)";

  return (
    <div
      style={{
        background: log.highlight
          ? "linear-gradient(135deg, rgba(35,10,18,0.97) 0%, rgba(18,5,10,0.99) 100%)"
          : "linear-gradient(135deg, rgba(22,8,5,0.95) 0%, rgba(10,3,2,0.98) 100%)",
        border: `1px solid ${log.highlight ? "rgba(249,168,201,0.3)" : "rgba(232,131,106,0.18)"}`,
        borderLeft: `2px solid ${accent}`,
        borderRadius: "4px",
        padding: "20px 22px",
        marginBottom: "14px",
        position: "relative",
        overflow: "hidden",
        boxShadow: `0 0 28px ${glowColor}, inset 0 0 40px rgba(0,0,0,0.35)`,
        animation: `fadeSlideIn 0.5s ease ${index * 0.18}s both`,
      }}
    >
      {/* Scanlines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px)",
          pointerEvents: "none",
        }}
      />

      <CornerAccents color={accent} />

      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <span
          style={{
            fontFamily: "'Courier New', monospace",
            fontSize: "9px",
            letterSpacing: "3px",
            color: `${accent}80`,
            fontWeight: 600,
          }}
        >
          LOG ENTRY {log.id}
        </span>
        <span
          style={{
            fontFamily: "'Courier New', monospace",
            fontSize: "9px",
            letterSpacing: "2px",
            color: `${accent}60`,
          }}
        >
          {log.type}
        </span>
      </div>

      {/* Tag */}
      <div
        style={{
          fontFamily: "'Courier New', monospace",
          fontSize: "12px",
          fontWeight: "bold",
          letterSpacing: "2.5px",
          color: accent,
          textShadow: `0 0 10px ${accent}80`,
          marginBottom: "14px",
          textTransform: "uppercase",
        }}
      >
        {log.tag}
      </div>

      {/* Content */}
      <p
        style={{
          fontFamily: "'Georgia', serif",
          fontSize: "14px",
          lineHeight: 1.85,
          color: log.highlight ? "rgba(255,220,230,0.92)" : "rgba(255,200,185,0.84)",
          margin: 0,
          fontStyle: "italic",
          position: "relative",
          zIndex: 1,
        }}
      >
        {log.content}
      </p>

      {/* Glow dot */}
      <div
        style={{
          position: "absolute",
          bottom: 14,
          right: 16,
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: accent,
          boxShadow: `0 0 8px ${accent}`,
          animation: "pulse 2.5s infinite",
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(ellipse at 50% 0%, #140608 0%, #0a0304 55%, #050102 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "48px 16px 60px",
      }}
    >
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.25; }
        }
        @keyframes scanMove {
          0%   { top: -4px; }
          100% { top: 100vh; }
        }
        @keyframes shimmer {
          0%, 100% { opacity: 0.6; }
          50%       { opacity: 1; }
        }
      `}</style>

      {/* Ambient scan line */}
      <div
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          height: "2px",
          background:
            "linear-gradient(90deg, transparent, rgba(249,168,201,0.2), transparent)",
          animation: "scanMove 8s linear infinite",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Title block */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "36px",
            animation: "fadeSlideIn 0.6s ease both",
          }}
        >
          <div
            style={{
              fontFamily: "'Courier New', monospace",
              fontSize: "9px",
              letterSpacing: "7px",
              color: "rgba(249,168,201,0.35)",
              marginBottom: "10px",
              textTransform: "uppercase",
            }}
          >
            ◈ Birthday Archive ◈
          </div>

          <h1
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "28px",
              fontWeight: 700,
              letterSpacing: "6px",
              color: "#f9c8d8",
              margin: "0 0 6px",
              textShadow:
                "0 0 30px rgba(249,168,201,0.5), 0 0 60px rgba(232,131,106,0.25)",
              textTransform: "uppercase",
            }}
          >
            Love Archive
          </h1>

          <div
            style={{
              fontFamily: "'Courier New', monospace",
              fontSize: "11px",
              letterSpacing: "3px",
              color: "rgba(249,168,201,0.6)",
              marginBottom: "14px",
            }}
          >
            {name}
          </div>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", justifyContent: "center" }}>
            <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, rgba(249,168,201,0.3))" }} />
            <span style={{ color: "rgba(249,168,201,0.6)", fontSize: "10px" }}>🌹</span>
            <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, rgba(249,168,201,0.3), transparent)" }} />
          </div>
        </div>

        {/* Status bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "9px 16px",
            background: "rgba(249,168,201,0.04)",
            border: "1px solid rgba(249,168,201,0.14)",
            borderRadius: "3px",
            marginBottom: "22px",
            fontFamily: "'Courier New', monospace",
            fontSize: "9px",
            letterSpacing: "2px",
            color: "rgba(249,168,201,0.45)",
            animation: "fadeSlideIn 0.6s ease 0.1s both",
          }}
        >
          <span>● ONLINE</span>
          <span style={{ animation: "shimmer 2s infinite" }}>
            🎂 {birthday}
          </span>
          <span>{logs.length} ENTRIES</span>
        </div>

        {/* Cards */}
        {logs.map((log, i) => (
          <LogCard key={log.id} log={log} index={i} />
        ))}

        {/* Footer */}
        <div
          style={{
            textAlign: "center",
            marginTop: "32px",
            fontFamily: "'Courier New', monospace",
            fontSize: "9px",
            letterSpacing: "4px",
            color: "rgba(249,168,201,0.18)",
          }}
        >
          — WITH LOVE · ALWAYS —
        </div>
      </div>
    </div>
  );
}