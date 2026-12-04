import { useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import { initialData } from "../../../pages/data";
import "../css/ProjectSection.css";

type ProjectItem = (typeof initialData)[number];

const heavyEase = [0.16, 1, 0.3, 1] as const;
const crispSpring = { type: "spring", stiffness: 380, damping: 30, mass: 0.85 } as const;

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  hasDraggedRef: React.MutableRefObject<boolean>;
  reduceMotion: boolean | null;
}

function ProjectCard({
  project,
  index,
  hasDraggedRef,
  reduceMotion,
}: ProjectCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const smoothNormX = useSpring(normX, { stiffness: 200, damping: 24 });
  const smoothNormY = useSpring(normY, { stiffness: 200, damping: 24 });

  // 3D Tilt & Counter-Parallax Image
  const rotateX = useTransform(smoothNormY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothNormX, [-0.5, 0.5], [-7, 7]);
  const imgShiftX = useTransform(smoothNormX, [-0.5, 0.5], [-8, 8]);
  const imgShiftY = useTransform(smoothNormY, [-0.5, 0.5], [-8, 8]);

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, color-mix(in srgb, var(--brand-primary) 14%, transparent), transparent 75%)`;

  function handleCardMove(e: MouseEvent<HTMLElement>) {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    normX.set(x / rect.width - 0.5);
    normY.set(y / rect.height - 0.5);
  }

  function handleCardLeave() {
    normX.set(0);
    normY.set(0);
  }

  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.25), ease: heavyEase }}
      onMouseMove={handleCardMove}
      onMouseLeave={handleCardLeave}
      style={
        reduceMotion
          ? undefined
          : { rotateX, rotateY, transformPerspective: 1100 }
      }
      className="project-card"
    >
      {/* Dynamic Cursor Glow */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="project-card__glow"
          style={{ background: spotlight }}
        />
      )}

      {/* Architectural Corner Brackets */}
      <span aria-hidden="true" className="p-bracket tl" />
      <span aria-hidden="true" className="p-bracket tr" />
      <span aria-hidden="true" className="p-bracket bl" />
      <span aria-hidden="true" className="p-bracket br" />

      {/* Top Meta Bar */}
      <div className="project-card__meta">
        <div className="project-card__index-wrap">
          <span className="project-card__index">{indexLabel}</span>
          <span className="project-card__line" />
        </div>
        <span className="project-card__tag">
          {project.tools[0]?.title || "Web App"}
        </span>
      </div>

      {/* Image Viewport dengan Parallax Shift */}
      <Link
        to={`/v2/projects/${project.id}`}
        onClick={(e) => {
          if (hasDraggedRef.current) e.preventDefault();
        }}
        className="project-card__media"
        tabIndex={-1}
        aria-hidden="true"
      >
        <motion.div
          className="project-card__media-inner"
          style={reduceMotion ? undefined : { x: imgShiftX, y: imgShiftY, scale: 1.07 }}
        >
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </motion.div>

        {/* Shutter Reveal Overlay saat hover */}
        <div className="project-card__overlay">
          <span className="overlay-pill">
            <span>Eksplorasi Studi Kasus</span>
            <ArrowUpRight size={16} />
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="project-card__body">
        <h3 className="project-card__title font-kenyan">
          <Link
            to={`/v2/projects/${project.id}`}
            onClick={(e) => {
              if (hasDraggedRef.current) e.preventDefault();
            }}
          >
            {project.title}
          </Link>
        </h3>

        <p className="project-card__desc">{project.description}</p>

        {/* Footer: Tech Stack & Magnetic Action */}
        <div className="project-card__footer">
          <div className="project-card__tools">
            {project.tools.slice(0, 3).map((tool) => (
              <span key={tool.title} className="tool-tag">
                {tool.title}
              </span>
            ))}
            {project.tools.length > 3 && (
              <span className="tool-tag tool-tag--more">
                +{project.tools.length - 3}
              </span>
            )}
          </div>

          <Link
            to={`/v2/projects/${project.id}`}
            onClick={(e) => {
              if (hasDraggedRef.current) e.preventDefault();
            }}
            className="project-card__link"
          >
            <span>Detail</span>
            <span className="link-circle">
              <ArrowUpRight size={14} />
            </span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectSection() {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedFilter, setSelectedFilter] = useState<string>("Semua");
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Drag-to-scroll state
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);
  const hasDragged = useRef(false);

  // Filter kategori dari stack utama yang muncul di proyek
  const filterCategories = useMemo(() => {
    const counts = new Map<string, number>();
    initialData.forEach((p) => {
      p.tools.forEach((t) => {
        counts.set(t.title, (counts.get(t.title) ?? 0) + 1);
      });
    });
    const topTools = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name]) => name);
    return ["Semua", ...topTools];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedFilter === "Semua") return initialData;
    return initialData.filter((p) =>
      p.tools.some((t) => t.title === selectedFilter),
    );
  }, [selectedFilter]);

  // Horizontal Scroll Progress & Velocity Skew
  const { scrollX, scrollXProgress } = useScroll({ container: trackRef });
  const smoothProgress = useSpring(scrollXProgress, {
    stiffness: 280,
    damping: 32,
  });

  const scrollVelocity = useVelocity(scrollX);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 40,
    stiffness: 350,
  });
  const trackSkew = useTransform(smoothVelocity, [-1800, 0, 1800], [4, 0, -4]);

  function updateScrollState() {
    const el = trackRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 8);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 8);

    const firstCard = el.querySelector(".project-card") as HTMLElement | null;
    const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 380;
    const idx = Math.min(
      Math.max(0, filteredProjects.length - 1),
      Math.max(0, Math.round(scrollLeft / cardWidth)),
    );
    setActiveIndex(idx);
  }

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
    setActiveIndex(0);
    const timer = setTimeout(updateScrollState, 60);
    window.addEventListener("resize", updateScrollState);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [selectedFilter, filteredProjects.length]);

  function handleScroll(direction: "left" | "right") {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector(".project-card") as HTMLElement | null;
    const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 380;

    el.scrollBy({
      left: direction === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });
  }

  // Mouse Drag Handlers
  function onMouseDown(e: MouseEvent<HTMLDivElement>) {
    const el = trackRef.current;
    if (!el) return;
    isDragging.current = true;
    hasDragged.current = false;
    startX.current = e.pageX - el.offsetLeft;
    scrollStart.current = el.scrollLeft;
    el.classList.add("is-grabbing");
  }

  function onMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!isDragging.current || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.3;
    if (Math.abs(walk) > 6) hasDragged.current = true;
    trackRef.current.scrollLeft = scrollStart.current - walk;
  }

  function stopDragging() {
    if (!isDragging.current) return;
    isDragging.current = false;
    trackRef.current?.classList.remove("is-grabbing");
  }

  const currentNum = String(activeIndex + 1).padStart(2, "0");
  const totalNum = String(filteredProjects.length).padStart(2, "0");

  return (
    <section
      id="projects"
      lang="id"
      aria-labelledby="projects-title"
      className="projects-stage"
    >
      {/* Dual-Layer Kinetic Marquee Background */}
      <div aria-hidden="true" className="projects-stage__marquee">
        <motion.div
          className="projects-marquee-track font-kenyan"
          animate={reduceMotion ? undefined : { x: ["-50%", "0%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        >
          {[0, 1].map((loop) => (
            <div key={loop} className="projects-marquee-group">
              <span>SELECTED WORKS</span>
              <span className="m-dot">✦</span>
              <span>FULLSTACK ARCHIVE</span>
              <span className="m-dot">✦</span>
              <span>PRODUCTION SYSTEMS</span>
              <span className="m-dot">✦</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="projects-stage__container"
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {/* HEADER EDITORIAL */}
        <div className="projects-header">
          <div>
            <div className="projects-kicker">
              <motion.span
                className="projects-kicker__line"
                variants={{
                  hidden: { scaleX: 0 },
                  visible: {
                    scaleX: 1,
                    transition: { duration: 0.65, ease: heavyEase },
                  },
                }}
              />
              <motion.span
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.45, delay: 0.12, ease: heavyEase },
                  },
                }}
              >
                ARSIP KARYA &amp; STUDI KASUS
              </motion.span>
            </div>

            <h2 id="projects-title" className="projects-title font-kenyan">
              <span className="projects-mask">
                <motion.span
                  variants={{
                    hidden: { y: "108%", rotate: 2 },
                    visible: {
                      y: "0%",
                      rotate: 0,
                      transition: { duration: 0.8, ease: heavyEase },
                    },
                  }}
                >
                  Selected{" "}
                </motion.span>
              </span>
              <span className="projects-mask">
                <motion.span
                  className="projects-title__accent"
                  variants={{
                    hidden: { y: "108%", rotate: -2 },
                    visible: {
                      y: "0%",
                      rotate: 0,
                      transition: { duration: 0.8, delay: 0.08, ease: heavyEase },
                    },
                  }}
                >
                  Projects
                </motion.span>
              </span>
            </h2>
          </div>

          {/* Kanan Header: Filter Pills + Counter + Arrow Controls */}
          <motion.div
            className="projects-toolbar"
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, delay: 0.2, ease: heavyEase },
              },
            }}
          >
            {/* Interactive Stack Filter */}
            <LayoutGroup id="project-filters">
              <div
                className="projects-filters"
                role="group"
                aria-label="Filter proyek berdasarkan teknologi"
              >
                {filterCategories.map((cat) => {
                  const isActive = selectedFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedFilter(cat)}
                      className={`filter-pill ${isActive ? "is-active" : ""}`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="active-filter-pill"
                          className="filter-pill__bg"
                          transition={crispSpring}
                        />
                      )}
                      <span className="filter-pill__label">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>

            {/* Counter & Nav Arrows */}
            <div className="projects-controls">
              <div className="projects-counter" aria-live="polite">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={currentNum}
                    initial={reduceMotion ? false : { y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduceMotion ? undefined : { y: -14, opacity: 0 }}
                    transition={crispSpring}
                  >
                    {currentNum}
                  </motion.span>
                </AnimatePresence>
                <span className="total">/{totalNum}</span>
              </div>

              <div className="projects-nav-btns">
                <button
                  type="button"
                  onClick={() => handleScroll("left")}
                  disabled={!canScrollLeft}
                  aria-label="Proyek sebelumnya"
                  className="proj-nav-btn"
                >
                  <ArrowLeft size={18} />
                </button>

                <button
                  type="button"
                  onClick={() => handleScroll("right")}
                  disabled={!canScrollRight}
                  aria-label="Proyek berikutnya"
                  className="proj-nav-btn"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* HORIZONTAL PROJECT TRACK WITH VELOCITY SKEW */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          className="projects-track"
        >
          <motion.div
            className="projects-track__inner"
            style={reduceMotion ? undefined : { skewX: trackSkew }}
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  hasDraggedRef={hasDragged}
                  reduceMotion={reduceMotion}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* BOTTOM SCROLL PROGRESS BAR */}
        <div className="projects-progress-wrap" aria-hidden="true">
          <div className="projects-progress-bg">
            <motion.div
              className="projects-progress-fill"
              style={{
                scaleX: reduceMotion ? 1 : smoothProgress,
              }}
            />
          </div>
          <div className="projects-hint">
            <Layers size={13} />
            <span>Tarik atau gunakan panah untuk eksplorasi</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}