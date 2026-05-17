import { r as reactExports, j as jsxRuntimeExports } from "./index-D9xzzaT0.js";
import { g as getLocationFromTimezone } from "./prayerCalculator-BYwKL6gx.js";
import { m as motion } from "./proxy-C8SyhbRr.js";
const KAABA = { lat: 21.4225, lon: 39.8262 };
function toRad(deg) {
  return deg * Math.PI / 180;
}
function toDeg(rad) {
  return rad * 180 / Math.PI;
}
function calculateQibla(lat, lon) {
  const dLon = toRad(KAABA.lon - lon);
  const lat1 = toRad(lat);
  const lat2 = toRad(KAABA.lat);
  const y = Math.sin(dLon) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
  const bearing = toDeg(Math.atan2(y, x));
  return (bearing % 360 + 360) % 360;
}
const DEGREE_MARKS = Array.from({ length: 24 }, (_, i) => i * 15);
const CARDINAL = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
function CompassLabel({ deg }) {
  const cardinal = CARDINAL[Math.round(deg / 45) % 8];
  const label = cardinal ?? String(deg);
  const isCardinal = [0, 90, 180, 270].includes(deg);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "absolute flex items-center justify-center",
      style: {
        width: 28,
        height: 28,
        left: "50%",
        top: "50%",
        transform: `rotate(${deg}deg) translateY(-126px) rotate(${-deg}deg) translate(-50%, -50%)`,
        color: isCardinal ? "var(--color-gold)" : "#aaa",
        fontSize: isCardinal ? 13 : 10,
        fontWeight: isCardinal ? 700 : 400
      },
      children: [0, 45, 90, 135, 180, 225, 270, 315].includes(deg) ? label : String(deg)
    }
  );
}
function QiblaPage() {
  const location = getLocationFromTimezone();
  const qiblaDeg = calculateQibla(location.lat, location.lng);
  const [compassRotation] = reactExports.useState(0);
  const [mounted, setMounted] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setMounted(true);
  }, []);
  const qiblaArrowStyle = {
    transform: `rotate(${qiblaDeg + compassRotation}deg)`,
    transition: "transform 1.2s cubic-bezier(0.4, 0, 0.2, 1)"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", style: { background: "var(--color-pearl)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "fixed inset-0 pointer-events-none overflow-hidden",
        style: { zIndex: 0 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full animate-breathe",
              style: {
                background: "radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)",
                pointerEvents: "none"
              }
            }
          ),
          ["✦", "☪", "✦-2"].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute text-4xl opacity-5 animate-float-slow",
              style: {
                left: `${i * 35 + 5}%`,
                top: `${i * 25 + 10}%`,
                animationDelay: `${i * 1.5}s`
              },
              children: s
            },
            s
          ))
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", style: { zIndex: 1 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "text-center py-12 px-4",
          initial: { opacity: 0, y: -30 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-5xl font-bold text-gold-gradient mb-2", children: "Qibla Direction" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "arabic-text text-3xl",
                style: { color: "var(--color-emerald)" },
                children: "اتجاه القبلة"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold w-48 mx-auto mt-4" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "text-center mb-8 px-4",
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { delay: 0.4 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "inline-flex items-center gap-2 px-5 py-2 rounded-full glass-card text-sm font-medium",
              style: { border: "1px solid rgba(135,206,235,0.5)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "animate-ping-gold w-2 h-2 rounded-full",
                    style: { background: "var(--color-emerald)" }
                  }
                ),
                "📍 Approximate location: ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: location.city }),
                " —",
                " ",
                location.timezone
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "flex justify-center mb-10 px-4",
          initial: { opacity: 0, scale: 0.7 },
          animate: { opacity: mounted ? 1 : 0, scale: mounted ? 1 : 0.7 },
          transition: {
            delay: 0.3,
            duration: 0.8,
            type: "spring",
            stiffness: 120
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "glass-card-strong relative flex items-center justify-center animate-glow-pulse",
              style: {
                width: 300,
                height: 300,
                borderRadius: "50%",
                border: "2px solid rgba(201,168,76,0.45)",
                boxShadow: "0 0 60px rgba(201,168,76,0.18), 0 0 120px rgba(201,168,76,0.08)"
              },
              "data-ocid": "qibla.compass_target",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute inset-0 rounded-full animate-spin-slow",
                    style: { opacity: 0.85 },
                    children: DEGREE_MARKS.map((deg) => /* @__PURE__ */ jsxRuntimeExports.jsx(CompassLabel, { deg }, deg))
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute w-52 h-52 rounded-full",
                    style: {
                      background: "rgba(255,255,255,0.65)",
                      backdropFilter: "blur(12px)",
                      border: "1px solid rgba(201,168,76,0.3)",
                      boxShadow: "inset 0 4px 20px rgba(0,0,0,0.05)"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute w-3 h-3 rounded-full",
                    style: {
                      background: "var(--color-gold)",
                      boxShadow: "0 0 12px rgba(201,168,76,0.7)",
                      zIndex: 20
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute w-1 rounded-full animate-breathe",
                    style: {
                      height: 80,
                      top: "50%",
                      transform: "translateX(-50%) translateY(-100%)",
                      background: "linear-gradient(to bottom, var(--color-gold), rgba(201,168,76,0.3))",
                      left: "50%",
                      transformOrigin: "bottom center",
                      borderRadius: 4,
                      zIndex: 10,
                      filter: "drop-shadow(0 0 4px rgba(201,168,76,0.5))"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute w-1 rounded-full",
                    style: {
                      height: 60,
                      top: "50%",
                      transform: "translateX(-50%)",
                      background: "linear-gradient(to top, var(--color-emerald), rgba(27,107,58,0.3))",
                      left: "50%",
                      transformOrigin: "top center",
                      borderRadius: 4,
                      zIndex: 10
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "absolute flex flex-col items-center",
                    style: {
                      ...qiblaArrowStyle,
                      width: "100%",
                      height: "100%",
                      top: 0,
                      left: 0,
                      zIndex: 15
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          style: {
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            width: 4,
                            height: 90,
                            transform: "translateX(-50%) translateY(-100%)",
                            transformOrigin: "bottom center",
                            background: "linear-gradient(to bottom, rgba(201,168,76,0.2), var(--color-gold))",
                            borderRadius: 4,
                            filter: "drop-shadow(0 0 6px rgba(201,168,76,0.6))"
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          style: {
                            position: "absolute",
                            top: "calc(50% - 90px - 24px)",
                            left: "50%",
                            transform: "translateX(-50%)",
                            fontSize: 22,
                            lineHeight: 1,
                            filter: "drop-shadow(0 0 8px rgba(201,168,76,0.7))"
                          },
                          children: "🕋"
                        }
                      )
                    ]
                  }
                )
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "text-center mb-8 px-4",
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.8 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "text-4xl font-bold mb-1",
                style: { color: "var(--color-gold)" },
                children: [
                  Math.round(qiblaDeg),
                  "°"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg font-semibold", style: { color: "#555" }, children: [
              "Qibla is",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { style: { color: "var(--color-gold)" }, children: [
                Math.round(qiblaDeg),
                "°"
              ] }),
              " ",
              "from North"
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 pb-16 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "glass-card p-5",
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "🧭" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold mb-1", style: { color: "#333" }, children: "How to Use" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "text-sm",
                    style: { color: "#666", lineHeight: 1.8 },
                    children: [
                      "Face ",
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                        Math.round(qiblaDeg),
                        "° from North"
                      ] }),
                      " to face the direction of the Kaaba in Makkah, Saudi Arabia. Use the gold arrow above as your guide."
                    ]
                  }
                )
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "glass-card p-5",
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { delay: 0.1 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "📍" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold mb-1", style: { color: "#333" }, children: "Approximate Direction" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "text-sm",
                    style: { color: "#666", lineHeight: 1.8 },
                    children: [
                      "This direction is calculated from your detected timezone (",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: location.timezone }),
                      "). For the highest precision, cross-verify with a physical compass or GPS."
                    ]
                  }
                )
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "glass-card p-5",
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { delay: 0.15 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: "🕋" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold mb-1", style: { color: "#333" }, children: "The Sacred Kaaba" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-sm",
                    style: { color: "#666", lineHeight: 1.8 },
                    children: "The Kaaba stands at Masjid al-Haram in Makkah, Saudi Arabia (21.4225°N, 39.8262°E). Muslims worldwide unify in prayer facing this single blessed direction."
                  }
                )
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "flex justify-center py-4",
            initial: { opacity: 0, scale: 0.8 },
            whileInView: { opacity: 1, scale: 1 },
            viewport: { once: true },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "glass-card p-6 w-40 h-44 flex flex-col items-center justify-end relative overflow-hidden",
                style: {
                  border: "2px solid rgba(201,168,76,0.4)",
                  boxShadow: "0 0 40px rgba(201,168,76,0.15)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute inset-0",
                      style: {
                        background: "linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute",
                      style: {
                        top: "35%",
                        left: 0,
                        right: 0,
                        height: "18%",
                        background: "linear-gradient(90deg, #C9A84C, #E8C96D, #C9A84C)",
                        opacity: 0.85
                      }
                    }
                  ),
                  [10, 30, 55, 75, 92].map((x) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute w-1 h-1 rounded-full",
                      style: {
                        left: `${x}%`,
                        top: "25%",
                        background: "rgba(201,168,76,0.5)"
                      }
                    },
                    x
                  )),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute",
                      style: {
                        bottom: 0,
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: 22,
                        height: 30,
                        background: "linear-gradient(180deg, #C9A84C, #8a6d12)",
                        borderRadius: "3px 3px 0 0"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 text-3xl", style: { zIndex: 2 }, children: "🕋" })
                ]
              }
            )
          }
        )
      ] })
    ] })
  ] });
}
export {
  QiblaPage as default
};
