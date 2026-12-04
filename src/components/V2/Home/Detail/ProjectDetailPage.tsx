import { useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Maximize2,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { initialData } from "../../../../pages/data";
import "../../css/ProjectDetailPage.css";

const heavyEase = [0.16, 1, 0.3, 1] as const;
const crispSpring = { type: "spring", stiffness: 380, damping: 30 } as const;

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const reduceMotion = useReducedMotion();

  const projectIndex = initialData.findIndex((p) => p.id === Number(id));
  const project = projectIndex >= 0 ? initialData[projectIndex] : undefined;

  const nextProject = useMemo(() => {
    if (projectIndex < 0 || initialData.length <= 1) return null;
    return initialData[(projectIndex + 1) % initialData.length];
  }, [projectIndex]);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeScreenshotIndex, setActiveScreenshotIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Drag-to-scroll refs
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);
  const hasDragged = useRef(false);

  // Page vertical reading progress
  const { scrollYProgress } = useScroll();
  const pageProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
  });

  // Gallery horizontal velocity skew
  const { scrollX } = useScroll({ container: scrollContainerRef });
  const scrollVelocity = useVelocity(scrollX);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 40,
    stiffness: 340,
  });
  const gallerySkew = useTransform(smoothVelocity, [-1800, 0, 1800], [3.5, 0, -3.5]);

  // Reset saat pindah project (misal lewat Next Project portal)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setActiveScreenshotIndex(0);
    setLightboxIndex(null);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0 });
    }
  }, [id]);

  // Navigasi Keyboard (ArrowLeft / ArrowRight / Escape)
  useEffect(() => {
    if (!project) return;
    const total = project.screenshots.length;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && lightboxIndex !== null) {
        setLightboxIndex(null);
        return;
      }
      if (e.key === "ArrowRight") {
        if (lightboxIndex !== null) {
          setLightboxIndex((prev) =>
            prev !== null ? Math.min(total - 1, prev + 1) : null,
          );
        } else {
          scrollToScreenshot(Math.min(total - 1, activeScreenshotIndex + 1));
        }
      } else if (e.key === "ArrowLeft") {
        if (lightboxIndex !== null) {
          setLightboxIndex((prev) =>
            prev !== null ? Math.max(0, prev - 1) : null,
          );
        } else {
          scrollToScreenshot(Math.max(0, activeScreenshotIndex - 1));
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, activeScreenshotIndex, lightboxIndex]);

  // Lock body scroll saat lightbox terbuka
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  function handleScrollDetection() {
    if (!scrollContainerRef.current || !project?.screenshots.length) return;
    const container = scrollContainerRef.current;
    const cards = Array.from(
      container.querySelectorAll(".pd-slide"),
    ) as HTMLElement[];
    const containerCenter = container.scrollLeft + container.clientWidth / 2;

    let closestIndex = 0;
    let minDistance = Infinity;

    cards.forEach((child, index) => {
      const childCenter = child.offsetLeft + child.clientWidth / 2;
      const distance = Math.abs(containerCenter - childCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    if (closestIndex !== activeScreenshotIndex) {
      setActiveScreenshotIndex(closestIndex);
    }
  }

  function scrollToScreenshot(index: number) {
    const container = scrollContainerRef.current;
    if (!container) return;
    const cards = container.querySelectorAll(".pd-slide");
    const target = cards[index] as HTMLElement | undefined;
    if (target) {
      container.scrollTo({
        left: target.offsetLeft - 8,
        behavior: "smooth",
      });
      setActiveScreenshotIndex(index);
    }
  }

  function onMouseDown(e: MouseEvent<HTMLDivElement>) {
    const el = scrollContainerRef.current;
    if (!el) return;
    isDragging.current = true;
    hasDragged.current = false;
    startX.current = e.pageX - el.offsetLeft;
    scrollStart.current = el.scrollLeft;
    el.classList.add("is-grabbing");
  }

  function onMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!isDragging.current || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.25;
    if (Math.abs(walk) > 6) hasDragged.current = true;
    scrollContainerRef.current.scrollLeft = scrollStart.current - walk;
  }

  function stopDragging() {
    if (!isDragging.current) return;
    isDragging.current = false;
    scrollContainerRef.current?.classList.remove("is-grabbing");
  }

  if (!project) {
    return (
      <div className="pd-notfound">
        <span className="pd-notfound__code font-kenyan">404</span>
        <h2>Proyek Tidak Ditemukan</h2>
        <Link to="/v2" className="pd-back-btn">
          <ArrowLeft size={16} />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>
    );
  }

  const caseNumber = String(projectIndex + 1).padStart(2, "0");
  const currentViewNum = String(activeScreenshotIndex + 1).padStart(2, "0");
  const totalViewNum = String(project.screenshots.length).padStart(2, "0");
  const activeScreenshot = project.screenshots[activeScreenshotIndex];

  return (
    <div className="pd-page" lang="id">
      {/* Top Reading Progress Bar */}
      <motion.div
        aria-hidden="true"
        className="pd-reading-bar"
        style={{ scaleX: reduceMotion ? 1 : pageProgress }}
      />

      {/* Kinetic Background Watermark */}
      <div aria-hidden="true" className="pd-marquee">
        <motion.div
          className="pd-marquee__track font-kenyan"
          animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 36, ease: "linear", repeat: Infinity }}
        >
          {[0, 1].map((loop) => (
            <div key={loop} className="pd-marquee__group">
              <span>{project.title.toUpperCase()}</span>
              <span className="pd-dot">✦</span>
              <span>CASE STUDY {caseNumber}</span>
              <span className="pd-dot">✦</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="pd-container">
        {/* TOP NAVIGATION BAR */}
        <motion.header
          className="pd-topbar"
          initial={reduceMotion ? false : { opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: heavyEase }}
        >
          <Link to="/v2" className="pd-back-btn">
            <ArrowLeft size={16} className="pd-back-icon" />
            <span>Kembali ke Arsip</span>
          </Link>

          <div className="pd-case-badge">
            <span className="pd-case-badge__dot" />
            <span>STUDI KASUS // {caseNumber}</span>
          </div>
        </motion.header>

        {/* HERO EDITORIAL GRID */}
        <section className="pd-hero">
          <div className="pd-hero__left">
            <motion.div
              className="pd-kicker"
              initial={reduceMotion ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: heavyEase }}
            >
              <span className="pd-kicker__line" />
              <span>{project.tools[0]?.title || "WEB APPLICATION"}</span>
            </motion.div>

            <h1 className="pd-title font-kenyan">
              <span className="pd-mask">
                <motion.span
                  initial={reduceMotion ? false : { y: "108%", rotate: 1.5 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 0.8, ease: heavyEase }}
                >
                  {project.title}
                </motion.span>
              </span>
            </h1>
          </div>

          <motion.div
            className="pd-hero__middle"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: heavyEase }}
          >
            <p className="pd-description">{project.description}</p>

            <div className="pd-repo-links">
              {project.githubFe && project.githubFe.trim() !== "" && (
                <a
                  href={project.githubFe}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pd-repo-btn"
                >
                  <Github size={15} />
                  <span>Frontend Repo</span>
                  <ExternalLink size={13} className="pd-ext-icon" />
                </a>
              )}
              {project.githubBe && project.githubBe.trim() !== "" && (
                <a
                  href={project.githubBe}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pd-repo-btn"
                >
                  <Github size={15} />
                  <span>Backend Repo</span>
                  <ExternalLink size={13} className="pd-ext-icon" />
                </a>
              )}
            </div>
          </motion.div>

          <motion.aside
            className="pd-hero__stack"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: heavyEase }}
          >
            <h2 className="pd-stack-heading">
              <span>TECH STACK</span>
              <span className="pd-stack-count">({project.tools.length})</span>
            </h2>

            <div className="pd-stack-list">
              {project.tools.map((tool, idx) => (
                <motion.div
                  key={tool.id}
                  className="pd-stack-pill"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.28 + idx * 0.04,
                    ease: heavyEase,
                  }}
                >
                  <img
                    src={tool.image}
                    alt={tool.title}
                    loading="lazy"
                    decoding="async"
                  />
                  <span>{tool.title}</span>
                </motion.div>
              ))}
            </div>
          </motion.aside>
        </section>

        {/* SHOWCASE GALLERY SECTION */}
        <section className="pd-showcase" aria-label="Galeri Tampilan Proyek">
          <div className="pd-showcase__header">
            <div>
              <span className="pd-showcase__eyebrow">ANTARMUKA &amp; FITUR</span>
              <h2 className="pd-showcase__title font-kenyan">
                Project Showcase
              </h2>
            </div>

            <div className="pd-showcase__controls">
              <div className="pd-counter" aria-live="polite">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={currentViewNum}
                    initial={reduceMotion ? false : { y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduceMotion ? undefined : { y: -14, opacity: 0 }}
                    transition={crispSpring}
                  >
                    {currentViewNum}
                  </motion.span>
                </AnimatePresence>
                <span className="pd-counter__total">/{totalViewNum}</span>
              </div>

              <div className="pd-nav-btns">
                <button
                  type="button"
                  onClick={() => scrollToScreenshot(activeScreenshotIndex - 1)}
                  disabled={activeScreenshotIndex === 0}
                  aria-label="Tampilan sebelumnya"
                  className="pd-nav-btn"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToScreenshot(activeScreenshotIndex + 1)}
                  disabled={
                    activeScreenshotIndex === project.screenshots.length - 1
                  }
                  aria-label="Tampilan berikutnya"
                  className="pd-nav-btn"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Draggable Track with Velocity Skew */}
          <div
            ref={scrollContainerRef}
            onScroll={handleScrollDetection}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={stopDragging}
            onMouseLeave={stopDragging}
            className="pd-track"
          >
            <motion.div
              className="pd-track__inner"
              style={reduceMotion ? undefined : { skewX: gallerySkew }}
            >
              {project.screenshots.map((ss, idx) => {
                const isActive = activeScreenshotIndex === idx;
                return (
                  <motion.div
                    key={ss.id}
                    className={`pd-slide ${isActive ? "is-active" : ""}`}
                    initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: Math.min(idx * 0.08, 0.3),
                      ease: heavyEase,
                    }}
                  >
                    {/* Corner Brackets */}
                    <span aria-hidden="true" className="pd-bracket tl" />
                    <span aria-hidden="true" className="pd-bracket br" />

                    <div className="pd-slide__frame">
                      <img
                        src={ss.image}
                        alt={`Tampilan ${idx + 1} - ${project.title}`}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                      />

                      <button
                        type="button"
                        aria-label={`Perbesar tampilan ${idx + 1}`}
                        className="pd-zoom-btn"
                        onClick={() => {
                          if (!hasDragged.current) setLightboxIndex(idx);
                        }}
                      >
                        <Maximize2 size={15} />
                        <span>Perbesar</span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Interactive Filmstrip Dots */}
          <LayoutGroup id="pd-filmstrip">
            <div className="pd-filmstrip" role="tablist" aria-label="Pilih tampilan">
              {project.screenshots.map((ss, idx) => {
                const isActive = activeScreenshotIndex === idx;
                return (
                  <button
                    key={ss.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => scrollToScreenshot(idx)}
                    className={`pd-thumb ${isActive ? "is-active" : ""}`}
                  >
                    <img src={ss.image} alt={`Thumbnail ${idx + 1}`} />
                    {isActive && (
                      <motion.span
                        layoutId="pd-active-thumb"
                        className="pd-thumb__ring"
                        transition={crispSpring}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Active Screenshot Description Panel */}
          <div className="pd-caption-box">
            <motion.div
              className="pd-caption-bar"
              animate={{
                scaleX:
                  (activeScreenshotIndex + 1) /
                  Math.max(1, project.screenshots.length),
              }}
              transition={{ duration: 0.35, ease: heavyEase }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeScreenshotIndex}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: heavyEase }}
                className="pd-caption-content"
              >
                <span className="pd-caption-tag">
                  VIEW {currentViewNum} / {totalViewNum}
                </span>
                <p>{activeScreenshot?.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* NEXT PROJECT PORTAL */}
        {nextProject && (
          <footer className="pd-next-portal">
            <span className="pd-next-portal__label">PROYEK SELANJUTNYA</span>
            <Link
              to={`/v2/projects/${nextProject.id}`}
              className="pd-next-portal__link"
            >
              <span className="pd-next-portal__title font-kenyan">
                {nextProject.title}
              </span>
              <span className="pd-next-portal__circle">
                <ArrowUpRight size={22} />
              </span>
            </Link>
          </footer>
        )}
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && project.screenshots[lightboxIndex] && (
          <motion.div
            className="pd-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau gambar layar penuh"
          >
            <div
              className="pd-lightbox__inner"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pd-lightbox__top">
                <span className="pd-lightbox__counter">
                  {String(lightboxIndex + 1).padStart(2, "0")} / {totalViewNum}
                </span>
                <button
                  type="button"
                  className="pd-lightbox__close"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Tutup pratinjau"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="pd-lightbox__stage">
                <button
                  type="button"
                  className="pd-lightbox__nav"
                  disabled={lightboxIndex === 0}
                  onClick={() => setLightboxIndex((i) => (i ? i - 1 : 0))}
                  aria-label="Gambar sebelumnya"
                >
                  <ArrowLeft size={20} />
                </button>

                <motion.img
                  key={lightboxIndex}
                  src={project.screenshots[lightboxIndex].image}
                  alt={`Full view ${lightboxIndex + 1}`}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: heavyEase }}
                  className="pd-lightbox__img"
                />

                <button
                  type="button"
                  className="pd-lightbox__nav"
                  disabled={lightboxIndex === project.screenshots.length - 1}
                  onClick={() =>
                    setLightboxIndex((i) =>
                      i !== null
                        ? Math.min(project.screenshots.length - 1, i + 1)
                        : null,
                    )
                  }
                  aria-label="Gambar berikutnya"
                >
                  <ArrowRight size={20} />
                </button>
              </div>

              <p className="pd-lightbox__desc">
                {project.screenshots[lightboxIndex].description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}