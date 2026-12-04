import { useId, useState } from "react";
import type { MouseEvent } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Braces, Database, Layers, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { initialData, tools } from "../../../pages/data";
import "../css/SkillsSection.css";

const groups = [
  {
    id: "frontend",
    code: "01",
    label: "Antarmuka",
    icon: Braces,
    technologies: [
      {
        key: "React",
        label: "React",
        description:
          "Menyusun antarmuka dari komponen yang bisa dipakai ulang, seperti form dan dashboard.",
      },
      {
        key: "Vuejs",
        label: "Vue.js",
        description:
          "Membuat komponen interaktif untuk halaman seperti landing page barbershop.",
      },
      {
        key: "JavaScript",
        label: "JavaScript",
        description:
          "Menangani interaksi halaman, validasi form, dan pertukaran data dengan server.",
      },
      {
        key: "Typescript",
        label: "TypeScript",
        description:
          "Memberi tipe pada data, properti komponen, dan respons API agar kesalahan lebih cepat terlihat.",
      },
      {
        key: "HTML",
        label: "HTML",
        description:
          "Menyusun struktur halaman dengan elemen yang sesuai untuk navigasi, konten, dan form.",
      },
      {
        key: "CSS",
        label: "CSS",
        description:
          "Mengatur tata letak responsif, tipografi, dan transisi antarmuka.",
      },
      {
        key: "TailwinCSS",
        label: "Tailwind CSS",
        description:
          "Menjaga gaya dan jarak antarkomponen konsisten di berbagai ukuran layar.",
      },
      {
        key: "BOOTSTRAP",
        label: "Bootstrap",
        description:
          "Menyusun layout dan form responsif dengan grid serta komponen bawaan.",
      },
    ],
  },
  {
    id: "backend",
    code: "02",
    label: "Server & Data",
    icon: Database,
    technologies: [
      {
        key: "Node Js",
        label: "Node.js",
        description:
          "Menjalankan JavaScript di luar browser untuk pengembangan aplikasi web.",
      },
      {
        key: "PHP",
        label: "PHP",
        description:
          "Menangani proses di server untuk aplikasi e-commerce dan pemesanan.",
      },
      {
        key: "Laravel",
        label: "Laravel",
        description:
          "Menyusun routing, validasi, dan pengolahan data di aplikasi pemesanan.",
      },
      {
        key: ".Net",
        label: ".NET",
        description:
          "Membangun API yang menghubungkan antarmuka aplikasi pengelolaan kos dengan database.",
      },
      {
        key: "C Shap",
        label: "C#",
        description: "Menulis logika aplikasi dan model data di backend .NET.",
      },
      {
        key: "postgreSQL",
        label: "PostgreSQL",
        description:
          "Menyimpan data relasional untuk aplikasi pengelolaan kos.",
      },
      {
        key: "MYSQL",
        label: "MySQL",
        description:
          "Menyimpan data produk, akun, dan transaksi pada e-commerce perkebunan.",
      },
      {
        key: "SQLite",
        label: "SQLite",
        description:
          "Menyimpan data aplikasi pemesanan menggunakan database berbasis file.",
      },
    ],
  },
  {
    id: "tools",
    code: "03",
    label: "Peralatan",
    icon: Wrench,
    technologies: [
      {
        key: "git",
        label: "Git",
        description:
          "Mencatat perubahan kode dan mengerjakan fitur di branch terpisah.",
      },
      {
        key: "github",
        label: "GitHub",
        description:
          "Menyimpan repositori dan menerbitkan portofolio melalui GitHub Pages.",
      },
      {
        key: "Vite",
        label: "Vite",
        description:
          "Menjalankan server pengembangan dan membuat build produksi aplikasi web.",
      },
      {
        key: "Swagger",
        label: "Swagger",
        description:
          "Mendokumentasikan dan mencoba endpoint API aplikasi pengelolaan kos.",
      },
    ],
  },
];

const logosByTitle = new Map(tools.map(({ title, image }) => [title, image]));
const projectsByTool = new Map(
  tools.map(({ title }) => [
    title,
    initialData.filter((project) =>
      project.tools.some((tool) => tool.title === title),
    ),
  ]),
);

const smoothEase = [0.22, 1, 0.36, 1] as const;
const crispSpring = { type: "spring", stiffness: 420, damping: 34 } as const;

export default function SkillsSection() {
  const reduceMotion = useReducedMotion();
  const sectionId = useId();
  const trayId = `${sectionId}-tools`;
  const detailId = `${sectionId}-detail`;

  const [selection, setSelection] = useState({ group: 0, tool: 0 });
  const group = groups[selection.group];
  const technology = group.technologies[selection.tool];
  const projects = projectsByTool.get(technology.key) ?? [];

  // Spotlight & Subtle 3D Tilt (GPU-only)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const smoothNormX = useSpring(normX, { stiffness: 220, damping: 26 });
  const smoothNormY = useSpring(normY, { stiffness: 220, damping: 26 });

  const rotateX = useTransform(smoothNormY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothNormX, [-0.5, 0.5], [-6, 6]);
  const badgeShiftX = useTransform(smoothNormX, [-0.5, 0.5], [-10, 10]);
  const badgeShiftY = useTransform(smoothNormY, [-0.5, 0.5], [-10, 10]);

  const spotlight = useMotionTemplate`radial-gradient(340px circle at ${mouseX}px ${mouseY}px, color-mix(in srgb, var(--brand-primary) 12%, transparent), transparent 75%)`;

  function handleDetailMove(e: MouseEvent<HTMLDivElement>) {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    normX.set(x / rect.width - 0.5);
    normY.set(y / rect.height - 0.5);
  }

  function resetDetailMove() {
    normX.set(0);
    normY.set(0);
  }

  const activeNumber = String(selection.tool + 1).padStart(2, "0");
  const totalNumber = String(group.technologies.length).padStart(2, "0");

  return (
    <section
      id="skills"
      lang="id"
      className="skills-stage"
      aria-labelledby="stack-title"
    >
      {/* Kinetic Marquee Background */}
      <div aria-hidden="true" className="skills-stage__marquee">
        <motion.div
          className="skills-marquee-track font-kenyan"
          animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 32, ease: "linear", repeat: Infinity }}
        >
          {[0, 1].map((loop) => (
            <div key={loop} className="skills-marquee-group">
              <span>FRONTEND ARCHITECTURE</span>
              <span className="m-sep">/</span>
              <span>BACKEND &amp; DATABASE</span>
              <span className="m-sep">/</span>
              <span>MODERN WORKFLOW</span>
              <span className="m-sep">/</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="skills-stage__container"
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Header Editorial */}
        <div className="skills-header">
          <div>
            <div className="skills-kicker">
              <motion.span
                className="skills-kicker__line"
                variants={{
                  hidden: { scaleX: 0 },
                  visible: {
                    scaleX: 1,
                    transition: { duration: 0.65, ease: smoothEase },
                  },
                }}
              />
              <motion.span
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.45, delay: 0.12, ease: smoothEase },
                  },
                }}
              >
                KAPABILITAS TEKNIS
              </motion.span>
            </div>

            <h2 id="stack-title" className="skills-title font-kenyan">
              <span className="skills-mask">
                <motion.span
                  variants={{
                    hidden: { y: "105%" },
                    visible: {
                      y: "0%",
                      transition: { duration: 0.75, ease: smoothEase },
                    },
                  }}
                >
                  Skills &amp;{" "}
                </motion.span>
              </span>
              <span className="skills-mask">
                <motion.span
                  className="skills-title__accent"
                  variants={{
                    hidden: { y: "105%" },
                    visible: {
                      y: "0%",
                      transition: { duration: 0.75, delay: 0.08, ease: smoothEase },
                    },
                  }}
                >
                  Tech Stack
                </motion.span>
              </span>
            </h2>
          </div>

          <motion.p
            className="skills-subtitle"
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, delay: 0.2, ease: smoothEase },
              },
            }}
          >
            Pilih kategori dan teknologi untuk meninjau fungsi teknis serta
            implementasinya pada proyek nyata.
          </motion.p>
        </div>

        {/* Main Interactive Board (Tinggi terkunci stabil) */}
        <div className="skills-board">
          {/* KOLOM KIRI: Category Switcher & Fixed-Height Matrix */}
          <motion.div
            className="skills-matrix"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, delay: 0.15, ease: smoothEase },
              },
            }}
          >
            <LayoutGroup id={`${sectionId}-cats`}>
              <div
                className="skills-cats"
                role="group"
                aria-label="Kategori teknologi"
              >
                {groups.map(({ id, code, label, icon: Icon }, index) => {
                  const active = index === selection.group;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      aria-controls={trayId}
                      className={`skills-cat-btn ${active ? "is-active" : ""}`}
                      onClick={() =>
                        setSelection((prev) =>
                          prev.group === index ? prev : { group: index, tool: 0 },
                        )
                      }
                    >
                      {active && (
                        <motion.span
                          layoutId="skills-cat-pill"
                          className="skills-cat-btn__bg"
                          transition={crispSpring}
                        />
                      )}
                      <span className="skills-cat-btn__content">
                        <span className="cat-code">{code}</span>
                        <Icon aria-hidden="true" size={16} strokeWidth={2} />
                        <span>{label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>

            {/* Fixed-Height Tray: Tidak melompat saat jumlah item berubah */}
            <div id={trayId} className="skills-tray-wrapper">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={group.id}
                  className="skills-tray"
                  role="group"
                  aria-label={`Teknologi ${group.label}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: smoothEase }}
                >
                  {group.technologies.map(({ key, label }, index) => {
                    const active = index === selection.tool;
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={active}
                        aria-controls={detailId}
                        className={`skill-chip ${active ? "is-active" : ""}`}
                        onClick={() =>
                          setSelection((prev) =>
                            prev.group !== selection.group || prev.tool === index
                              ? prev
                              : { ...prev, tool: index },
                          )
                        }
                      >
                        <span className="skill-chip__inner">
                          <span className="skill-chip__logo">
                            <img
                              src={logosByTitle.get(key)}
                              alt=""
                              width={20}
                              height={20}
                            />
                          </span>
                          <span className="skill-chip__label">{label}</span>
                          <span className="skill-chip__idx">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* KOLOM KANAN: Fixed-Height 3D Spec Inspector */}
          <motion.div
            id={detailId}
            className="skills-inspector"
            aria-live="polite"
            aria-atomic="true"
            onMouseMove={handleDetailMove}
            onMouseLeave={resetDetailMove}
            style={
              reduceMotion
                ? undefined
                : { rotateX, rotateY, transformPerspective: 1100 }
            }
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, delay: 0.22, ease: smoothEase },
              },
            }}
          >
            {!reduceMotion && (
              <motion.div
                aria-hidden="true"
                className="skills-inspector__spotlight"
                style={{ background: spotlight }}
              />
            )}

            <span aria-hidden="true" className="corner-bracket tl" />
            <span aria-hidden="true" className="corner-bracket br" />

            <div className="inspector-topbar">
              <span className="inspector-category">
                <Layers size={14} />
                <span>{group.label}</span>
              </span>
              <div className="inspector-counter">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={activeNumber}
                    initial={reduceMotion ? false : { y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduceMotion ? undefined : { y: -12, opacity: 0 }}
                    transition={crispSpring}
                  >
                    {activeNumber}
                  </motion.span>
                </AnimatePresence>
                <span className="total">/{totalNumber}</span>
              </div>
            </div>

            {/* GPU-only Smooth Crossfade + Slide */}
            <div className="inspector-stage">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={technology.key}
                  className="inspector-body"
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.2, ease: smoothEase }}
                >
                  <div className="inspector-hero">
                    <div className="inspector-text">
                      <h3 className="font-kenyan">{technology.label}</h3>
                      <p>{technology.description}</p>
                    </div>

                    <motion.div
                      className="inspector-emblem"
                      style={
                        reduceMotion
                          ? undefined
                          : { x: badgeShiftX, y: badgeShiftY }
                      }
                    >
                      <div className="inspector-emblem__glow" />
                      <img
                        src={logosByTitle.get(technology.key)}
                        alt=""
                        width={44}
                        height={44}
                      />
                    </motion.div>
                  </div>

                  <div className="inspector-projects">
                    <h4>
                      {projects.length > 0
                        ? `Implementasi Proyek (${projects.length})`
                        : "Implementasi Proyek"}
                    </h4>

                    {projects.length > 0 ? (
                      <ul role="list" className="inspector-project-list">
                        {projects.map((project) => (
                          <li key={project.id}>
                            <Link
                              to={`/v2/projects/${project.id}`}
                              className="project-link-row"
                            >
                              <span className="project-link-row__title">
                                {project.title}
                              </span>
                              <span className="project-link-row__arrow">
                                <ArrowUpRight aria-hidden="true" size={16} />
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="inspector-empty">
                        Digunakan sebagai bagian dari ekosistem pengembangan &amp;
                        alur kerja harian.
                      </p>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}