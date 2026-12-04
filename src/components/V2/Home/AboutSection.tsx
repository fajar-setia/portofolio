import { useId, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import portrait from "../../../assets/logo/v2/about-fajar.webp";
import "../css/AboutSection.css";

const milestones = [
  {
    index: "01",
    year: "2021",
    title: "Fondasi Web",
    description:
      "Mendalami HTML, CSS, dan JavaScript secara otodidak lewat pembangunan berbagai proyek interaktif dari nol.",
  },
  {
    index: "02",
    year: "2023",
    title: "Fullstack Systems",
    description:
      "Membangun e-commerce perkebunan (PHP & MySQL) serta aplikasi manajemen kos berbasis React, Tailwind, .NET, dan PostgreSQL.",
  },
  {
    index: "03",
    year: "KINI",
    title: "End-to-End Architecture",
    description:
      "Merancang antarmuka modern yang cepat dan sistem backend yang siap bertumbuh sesuai skala aplikasi.",
  },
];

const marqueeItems = [
  "FULLSTACK DEVELOPER",
  "FRONTEND ARCHITECTURE",
  "BACKEND SYSTEMS",
  "UI ENGINEERING",
];

const heavyEase = [0.16, 1, 0.3, 1] as const;
const snapSpring = { type: "spring", stiffness: 380, damping: 32, mass: 0.8 } as const;

export default function AboutSection() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const tabsId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Scroll-Linked Parallax pada foto
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const photoParallaxY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  // Counter-Parallax & 3D Tilt pada Portrait
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 160, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 160, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const frameShiftX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);
  const frameShiftY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  // Magnetic CTA Button
  const btnX = useSpring(0, { stiffness: 250, damping: 18 });
  const btnY = useSpring(0, { stiffness: 250, damping: 18 });

  function handleStageMove(e: MouseEvent<HTMLDivElement>) {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function resetStage() {
    pointerX.set(0);
    pointerY.set(0);
  }

  function handleMagneticMove(e: MouseEvent<HTMLAnchorElement>) {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    btnX.set((e.clientX - rect.left - rect.width / 2) * 0.28);
    btnY.set((e.clientY - rect.top - rect.height / 2) * 0.28);
  }

  function resetMagnetic() {
    btnX.set(0);
    btnY.set(0);
  }

  function handleTabKey(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = milestones.length - 1;
    let next = index;

    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      next = index === last ? 0 : index + 1;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      next = index === 0 ? last : index - 1;
    } else {
      return;
    }

    e.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  }

  const current = milestones[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="about"
      lang="id"
      aria-labelledby="about-title"
      className="about-editorial"
    >
      {/* Seamless Infinite Marquee (Kiri -> Kanan) */}
      <div aria-hidden="true" className="about-editorial__marquee">
        <motion.div
          className="marquee-track font-kenyan"
          animate={reduceMotion ? undefined : { x: ["-50%", "0%"] }}
          transition={{
            duration: 28,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {[0, 1].map((group) => (
            <div key={group} className="marquee-group">
              {marqueeItems.map((text) => (
                <span key={`${group}-${text}`} className="marquee-item">
                  {text}
                  <span className="marquee-dot">✦</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="about-editorial__inner"
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* KOLOM KIRI: Visual Portrait dengan Dual-Layer Counter Parallax */}
        <div
          className="about-editorial__visual"
          onMouseMove={handleStageMove}
          onMouseLeave={resetStage}
        >
          <motion.div
            className="portrait-stage"
            style={
              reduceMotion
                ? undefined
                : { rotateX, rotateY, y: photoParallaxY, transformPerspective: 1000 }
            }
          >
            <motion.div
              aria-hidden="true"
              className="portrait-stage__slab"
              style={reduceMotion ? undefined : { x: frameShiftX, y: frameShiftY }}
              variants={{
                hidden: { opacity: 0, scale: 0.85 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  transition: { duration: 0.85, delay: 0.15, ease: heavyEase },
                },
              }}
            />

            <motion.div
              className="portrait-stage__frame"
              variants={{
                hidden: { clipPath: "inset(100% 0% 0% 0%)" },
                visible: {
                  clipPath: "inset(0% 0% 0% 0%)",
                  transition: { duration: 0.95, ease: heavyEase },
                },
              }}
            >
              <motion.img
                src={portrait}
                alt="Fajar Setia Pambudi"
                width={540}
                height={620}
                loading="lazy"
                decoding="async"
                variants={{
                  hidden: { scale: 1.25 },
                  visible: {
                    scale: 1,
                    transition: { duration: 1.2, ease: heavyEase },
                  },
                }}
              />
            </motion.div>

            <motion.div
              className="portrait-stage__tag"
              variants={{
                hidden: { opacity: 0, x: -16 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.6, delay: 0.45, ease: heavyEase },
                },
              }}
            >
              <span>ID / YK</span>
              <strong>2021—26</strong>
            </motion.div>
          </motion.div>
        </div>

        {/* KOLOM KANAN: Editorial Split Content */}
        <div className="about-editorial__content">
          <div className="editorial-top">
            <div>
              <div className="editorial-kicker">
                <motion.span
                  className="kicker-line"
                  variants={{
                    hidden: { scaleX: 0 },
                    visible: {
                      scaleX: 1,
                      transition: { duration: 0.7, ease: heavyEase },
                    },
                  }}
                />
                <motion.span
                  variants={{
                    hidden: { opacity: 0, x: -10 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: { duration: 0.5, delay: 0.2, ease: heavyEase },
                    },
                  }}
                >
                  TENTANG SAYA
                </motion.span>
              </div>

              <h2 id="about-title" className="editorial-name font-kenyan">
                <span className="mask-wrap">
                  <motion.span
                    variants={{
                      hidden: { y: "110%", rotate: 3 },
                      visible: {
                        y: "0%",
                        rotate: 0,
                        transition: { duration: 0.85, ease: heavyEase },
                      },
                    }}
                  >
                    Fajar Setia{" "}
                  </motion.span>
                </span>
                <span className="mask-wrap">
                  <motion.span
                    className="editorial-name__accent"
                    variants={{
                      hidden: { y: "110%", rotate: -3 },
                      visible: {
                        y: "0%",
                        rotate: 0,
                        transition: { duration: 0.85, delay: 0.08, ease: heavyEase },
                      },
                    }}
                  >
                    Pambudi
                  </motion.span>
                </span>
              </h2>
            </div>

            <motion.a
              href="#projects"
              className="magnetic-cta"
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnetic}
              style={reduceMotion ? undefined : { x: btnX, y: btnY }}
              whileTap={{ scale: 0.94 }}
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  transition: { duration: 0.6, delay: 0.3, ease: heavyEase },
                },
              }}
            >
              <span>Proyek</span>
              <ArrowUpRight size={18} strokeWidth={2.2} />
            </motion.a>
          </div>

          <motion.p
            className="editorial-bio"
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, delay: 0.25, ease: heavyEase },
              },
            }}
          >
            Fullstack developer yang membangun antarmuka web presisi sekaligus
            arsitektur backend yang siap bertumbuh dari sisi logika hingga data.
          </motion.p>

          <motion.div
            className="editorial-timeline"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, delay: 0.35, ease: heavyEase },
              },
            }}
          >
            <div className="timeline-nav">
              <div
                role="tablist"
                aria-label="Perjalanan karier"
                className="timeline-tabs"
              >
                {milestones.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.year}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`${tabsId}-tab-${idx}`}
                      aria-selected={isActive}
                      aria-controls={`${tabsId}-panel-${idx}`}
                      tabIndex={isActive ? 0 : -1}
                      className={`timeline-tab ${isActive ? "is-active" : ""}`}
                      onClick={() => setActiveIndex(idx)}
                      onKeyDown={(e) => handleTabKey(e, idx)}
                    >
                      <span className="timeline-tab__num">{item.index}</span>
                      <span className="timeline-tab__year">{item.year}</span>
                      {isActive && (
                        <motion.span
                          layoutId="editorial-underline"
                          className="timeline-tab__bar"
                          transition={snapSpring}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="timeline-counter" aria-hidden="true">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={current.index}
                    initial={reduceMotion ? false : { y: 22, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduceMotion ? undefined : { y: -22, opacity: 0 }}
                    transition={snapSpring}
                  >
                    {current.index}
                  </motion.span>
                </AnimatePresence>
                <span className="timeline-counter__total">/03</span>
              </div>
            </div>

            <div className="timeline-stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.year}
                  role="tabpanel"
                  id={`${tabsId}-panel-${activeIndex}`}
                  aria-labelledby={`${tabsId}-tab-${activeIndex}`}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, x: 18, clipPath: "inset(0 0 0 8%)" }
                  }
                  animate={{ opacity: 1, x: 0, clipPath: "inset(0 0 0 0%)" }}
                  exit={
                    reduceMotion
                      ? undefined
                      : { opacity: 0, x: -18, clipPath: "inset(0 8% 0 0)" }
                  }
                  transition={{ duration: 0.28, ease: heavyEase }}
                  className="timeline-panel"
                >
                  <h3>{current.title}</h3>
                  <p>{current.description}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}