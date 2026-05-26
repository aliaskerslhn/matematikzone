import { useState, useEffect } from "react";

const links = [
  {
    icon: "📲",
    label: "WhatsApp ile İletişime Geç",
    sub: "Hemen yazın, 24 saat içinde dönüş",
    color: "#25D366",
    bg: "rgba(37,211,102,0.10)",
    href: "https://wa.me/905346982657",
  },
  {
    icon: "📋",
    label: "Deneme Dersi Kayıt Formu",
    sub: "İlk ders ücretsiz — hemen rezervasyon yap",
    color: "#FF6B35",
    bg: "rgba(255,107,53,0.10)",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSdx48DJRQwT869eBkiboXqkIOG09K_JinK_c3B8E8wIMjKZ3Q/viewform?usp=dialog",
  },
  {
    icon: "📸",
    label: "Instagram Sayfamız",
    sub: "@matematikzonelgs — günlük soru & ipuçları",
    color: "#E1306C",
    bg: "rgba(225,48,108,0.10)",
    href: "https://www.instagram.com/matematikzonelgs",
  },
  {
    icon: "▶️",
    label: "YouTube Kanalı",
    sub: "Konu anlatımları & soru çözümleri",
    color: "#FF0000",
    bg: "rgba(255,0,0,0.08)",
    href: "https://www.youtube.com/@matematikzone",
  },
  {
    icon: "💬",
    label: "Ücretsiz Soru Çözüm Grubu",
    sub: "WhatsApp grubumuza katıl",
    color: "#7B61FF",
    bg: "rgba(123,97,255,0.10)",
    href: "https://wa.me/905346982657",
  },
  {
    icon: "📄",
    label: "LGS Deneme Sınavı (Ücretsiz PDF)",
    sub: "2026 formatında hazırlanmış deneme indir",
    color: "#0EA5E9",
    bg: "rgba(14,165,233,0.10)",
    href: "#",
  },
];

const stats = [
  { value: "500+", label: "Mutlu Öğrenci" },
  { value: "%94", label: "Hedef Liseye Yerleşme" },
  { value: "6+", label: "Yıl Deneyim" },
  { value: "4.9★", label: "Veli Memnuniyeti" },
];

const testimonials = [
  {
    name: "Elif A.",
    score: "498/500",
    text: "LGS'den 498 aldım! Matematiği hiç sevmezdim, şimdi en sevdiğim ders.",
    avatar: "E",
  },
  {
    name: "Kerem T.",
    score: "487/500",
    text: "3 ayda 40 puan artırdım. Anlatım çok sade ve akılda kalıcı.",
    avatar: "K",
  },
  {
    name: "Zeynep M.",
    score: "493/500",
    text: "Sınav öncesi paniği yendi. Her soruyu adım adım öğretti.",
    avatar: "Z",
  },
];

// Floating math symbols
const mathSymbols = ["∑", "π", "√", "∞", "∫", "△", "²", "÷", "×", "≠", "≥", "∈"];

function FloatingSymbol({ symbol, style }) {
  return (
    <span
      style={{
        position: "absolute",
        fontSize: "1.1rem",
        color: "rgba(255,255,255,0.07)",
        fontFamily: "'Georgia', serif",
        pointerEvents: "none",
        userSelect: "none",
        ...style,
      }}
    >
      {symbol}
    </span>
  );
}

function LinkCard({ link, index }) {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 300);
    if (link.href !== "#") window.open(link.href, "_blank");
  };

  return (
    <div
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        background: hovered ? link.bg : "rgba(255,255,255,0.04)",
        border: `1px solid ${hovered ? link.color : "rgba(255,255,255,0.08)"}`,
        borderRadius: "16px",
        padding: "1rem 1.25rem",
        cursor: "pointer",
        transition: "all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
        transform: hovered ? "translateY(-3px) scale(1.01)" : clicked ? "scale(0.97)" : "none",
        boxShadow: hovered ? `0 8px 30px ${link.color}22` : "none",
        animation: `fadeSlideIn 0.5s ease ${index * 0.07}s both`,
      }}
    >
      <span style={{ fontSize: "1.5rem", minWidth: "2rem", textAlign: "center" }}>{link.icon}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#F0F4FF", letterSpacing: "0.01em" }}>
          {link.label}
        </div>
        <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.45)", marginTop: "2px" }}>
          {link.sub}
        </div>
      </div>
      <span
        style={{
          color: link.color,
          fontSize: "1.1rem",
          transform: hovered ? "translateX(4px)" : "none",
          transition: "transform 0.2s",
        }}
      >
        →
      </span>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("links");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0B1120 0%, #0F1D35 50%, #0B1120 100%)",
        fontFamily: "'Segoe UI', 'Helvetica Neue', sans-serif",
        display: "flex",
        justifyContent: "center",
        padding: "2rem 1rem 4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background math symbols */}
      {mathSymbols.map((sym, i) => (
        <FloatingSymbol
          key={i}
          symbol={sym}
          style={{
            top: `${8 + (i * 7.5) % 85}%`,
            left: `${3 + (i * 11) % 94}%`,
            fontSize: `${0.8 + (i % 3) * 0.4}rem`,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}

      {/* Glow orbs */}
      <div style={{
        position: "fixed", top: "10%", left: "20%",
        width: "300px", height: "300px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "fixed", bottom: "20%", right: "10%",
        width: "400px", height: "400px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(14,165,233,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseRing {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(1.4); opacity: 0; }
        }
        @keyframes badgePop {
          0% { transform: scale(0.8); }
          60% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        @keyframes statCount {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div style={{
        width: "100%",
        maxWidth: "480px",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.6s ease",
      }}>

        {/* HEADER */}
        <div style={{ textAlign: "center", marginBottom: "2rem", animation: "fadeSlideIn 0.6s ease both" }}>
          {/* Avatar */}
          <div style={{ position: "relative", display: "inline-block", marginBottom: "1rem" }}>
            <div style={{
              width: "90px", height: "90px", borderRadius: "50%",
              background: "linear-gradient(135deg, #FF6B35, #FFB347)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "2.5rem",
              boxShadow: "0 0 0 3px rgba(255,107,53,0.3), 0 0 0 6px rgba(255,107,53,0.1)",
              margin: "0 auto",
              position: "relative",
              zIndex: 1,
            }}>
              🧮
            </div>
            {/* Pulse ring */}
            <div style={{
              position: "absolute", top: 0, left: "50%",
              transform: "translateX(-50%)",
              width: "90px", height: "90px", borderRadius: "50%",
              border: "2px solid rgba(255,107,53,0.5)",
              animation: "pulseRing 2s ease-out infinite",
            }} />
            {/* Online badge */}
            <div style={{
              position: "absolute", bottom: "2px", right: "2px",
              width: "20px", height: "20px", borderRadius: "50%",
              background: "#25D366",
              border: "2px solid #0B1120",
              animation: "badgePop 0.5s ease 0.8s both",
            }} />
          </div>

          <h1 style={{
            margin: "0 0 0.3rem",
            fontSize: "1.5rem",
            fontWeight: 800,
            color: "#F0F4FF",
            letterSpacing: "-0.02em",
          }}>
            Matematik Zone LGS
          </h1>
          <p style={{
            margin: "0 0 0.5rem",
            color: "rgba(255,255,255,0.5)",
            fontSize: "0.85rem",
            letterSpacing: "0.05em",
          }}>
            @matematikzonelgs
          </p>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.4rem",
            background: "rgba(255,107,53,0.12)",
            border: "1px solid rgba(255,107,53,0.25)",
            borderRadius: "20px",
            padding: "0.3rem 0.8rem",
            fontSize: "0.78rem",
            color: "#FF9A6C",
            fontWeight: 600,
          }}>
            🎯 LGS Hazırlık • Online Birebir Ve Grup Dersleri
          </div>
        </div>

        {/* STATS */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "0.6rem",
          marginBottom: "1.5rem",
          animation: "fadeSlideIn 0.6s ease 0.15s both",
        }}>
          {stats.map((s, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "12px",
              padding: "0.7rem 0.4rem",
              textAlign: "center",
              animation: `statCount 0.5s ease ${0.2 + i * 0.08}s both`,
            }}>
              <div style={{ fontSize: "1rem", fontWeight: 800, color: "#FF6B35", lineHeight: 1 }}>
                {s.value}
              </div>
              <div style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.4)", marginTop: "3px", lineHeight: 1.2 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* TABS */}
        <div style={{
          display: "flex",
          background: "rgba(255,255,255,0.04)",
          borderRadius: "12px",
          padding: "4px",
          marginBottom: "1.25rem",
          animation: "fadeSlideIn 0.6s ease 0.2s both",
        }}>
          {[
            { id: "links", label: "🔗 Bağlantılar" },
            { id: "testimonials", label: "⭐ Başarılar" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1,
                padding: "0.55rem",
                borderRadius: "9px",
                border: "none",
                cursor: "pointer",
                fontWeight: 700,
                fontSize: "0.82rem",
                transition: "all 0.2s",
                background: activeTab === tab.id
                  ? "linear-gradient(135deg, #FF6B35, #FF9A47)"
                  : "transparent",
                color: activeTab === tab.id ? "#fff" : "rgba(255,255,255,0.4)",
                boxShadow: activeTab === tab.id ? "0 4px 15px rgba(255,107,53,0.3)" : "none",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* LINKS TAB */}
        {activeTab === "links" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
            {links.map((link, i) => (
              <LinkCard key={i} link={link} index={i} />
            ))}
          </div>
        )}

        {/* TESTIMONIALS TAB */}
        {activeTab === "testimonials" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
            {testimonials.map((t, i) => (
              <div
                key={i}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "16px",
                  padding: "1.1rem",
                  animation: `fadeSlideIn 0.5s ease ${i * 0.1}s both`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.7rem" }}>
                  <div style={{
                    width: "42px", height: "42px", borderRadius: "50%",
                    background: "linear-gradient(135deg, #FF6B35, #7B61FF)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 800, fontSize: "1rem", color: "#fff",
                    flexShrink: 0,
                  }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: "#F0F4FF", fontSize: "0.9rem" }}>{t.name}</div>
                    <div style={{
                      fontSize: "0.75rem",
                      background: "linear-gradient(90deg, #FF6B35, #FFB347)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      fontWeight: 700,
                    }}>
                      LGS: {t.score}
                    </div>
                  </div>
                  <div style={{ marginLeft: "auto", color: "#FFB347", fontSize: "0.8rem" }}>★★★★★</div>
                </div>
                <p style={{
                  margin: 0,
                  fontSize: "0.85rem",
                  color: "rgba(255,255,255,0.6)",
                  lineHeight: 1.6,
                  fontStyle: "italic",
                }}>
                  "{t.text}"
                </p>
              </div>
            ))}

            {/* CTA */}
            <div
              style={{
                background: "linear-gradient(135deg, rgba(255,107,53,0.15), rgba(123,97,255,0.10))",
                border: "1px solid rgba(255,107,53,0.25)",
                borderRadius: "16px",
                padding: "1.25rem",
                textAlign: "center",
                animation: "fadeSlideIn 0.5s ease 0.3s both",
              }}
            >
              <div style={{ fontSize: "1.3rem", marginBottom: "0.4rem" }}>🎯</div>
              <div style={{ fontWeight: 800, color: "#F0F4FF", fontSize: "0.95rem", marginBottom: "0.3rem" }}>
                Sen de bu başarı hikayesinin parçası ol!
              </div>
              <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.45)", marginBottom: "0.9rem" }}>
                İlk deneme dersi tamamen ücretsiz
              </div>
              <button
                style={{
                  background: "linear-gradient(135deg, #FF6B35, #FF9A47)",
                  border: "none",
                  borderRadius: "10px",
                  padding: "0.65rem 1.5rem",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "0.88rem",
                  cursor: "pointer",
                  boxShadow: "0 4px 20px rgba(255,107,53,0.35)",
                }}
              >
                Kayıt Ol →
              </button>
            </div>
          </div>
        )}

        {/* FOOTER */}
        <div style={{
          textAlign: "center",
          marginTop: "2.5rem",
          color: "rgba(255,255,255,0.18)",
          fontSize: "0.72rem",
          animation: "fadeSlideIn 0.6s ease 0.5s both",
        }}>
          © Matematik Zone LGS • Tüm hakları saklıdır
        </div>
      </div>
    </div>
  );
}
