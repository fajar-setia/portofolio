import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { initialData } from "../../../pages/data";

export default function ProjectSection() {
  const targetRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Ubah progress scroll vertikal (0 ke 1) menjadi perpindahan horizontal
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-68%"]);

  return (
    <section ref={targetRef} id="projects" className="relative h-[280vh] w-full select-none">
      {/* CONTAINER STICKY / PINNED DURING SCROLL */}
      <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden py-6">
        
        {/* HEADER SECTION */}
        <div className="flex items-center justify-between mb-8 px-2 shrink-0">
          <h2 className="font-satoshi font-medium text-4xl sm:text-5xl md:text-6xl text-[var(--text-primary)] tracking-tight">
            [Projects.]
          </h2>

          <div className="hidden sm:flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-secondary)] uppercase tracking-wider">
            <span>Scroll down to explore</span>
            <span className="animate-bounce">↓</span>
          </div>
        </div>

        {/* TRACK HORIZONTAL PROJECT CARDS */}
        <div className="w-full overflow-hidden">
          <motion.div style={{ x }} className="flex items-stretch gap-6 px-2">
            {initialData.map((project) => (
              <motion.div
                key={project.id}
                className="shrink-0 w-[310px] sm:w-[380px] lg:w-[430px] bg-[var(--card-bg)] border border-[var(--border-color)] rounded-[28px] p-4 sm:p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300 group"
              >
                {/* GAMBAR PREVIEW PROJECT */}
                <div className="relative w-full h-[210px] sm:h-[240px] rounded-[20px] overflow-hidden bg-[var(--bg-main)] mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    <span className="text-[10px] font-semibold text-white tracking-wider uppercase">
                      {project.tools[0]?.title || "Web App"}
                    </span>
                  </div>
                </div>

                {/* INFORMASI PROJECT */}
                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight mb-1 group-hover:text-[var(--brand-primary)] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>

                  {/* FOOTER CARD */}
                  <div className="flex items-center justify-between pt-3 border-t border-[var(--border-color)] mt-auto">
                    <span className="text-xs font-medium text-[var(--text-secondary)] truncate max-w-[180px]">
                      {project.tools.slice(0, 3).map((t) => t.title).join(", ")}
                    </span>

                    {/* Mengarah ke Halaman Detail Project berdasarkan ID */}
                    <Link
                      to={`/v2/projects/${project.id}`}
                      className="flex items-center gap-1 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--brand-primary)] transition-colors group/link"
                    >
                      Learn more
                      <ArrowUpRight
                        size={16}
                        className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                      />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}