import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Github, Linkedin, Instagram, Mail, Globe } from "lucide-react";

import HeroFotoBody from "../../../assets/logo/v2/foto_fajar.png";

export default function HeroSection() {
  const socials = [
    { label: "Github", icon: Github, href: "https://github.com/" },
    { label: "Linkedin", icon: Linkedin, href: "https://linkedin.com/" },
    { label: "Instagram", icon: Instagram, href: "https://instagram.com/" },
    { label: "Email", icon: Mail, href: "mailto:fajarsetiapambudi@email.com" },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 120, damping: 18 },
    },
  };

  const textLeftVariants: Variants = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 90, damping: 16, delay: 0.1 },
    },
  };

  const textRightVariants: Variants = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 90, damping: 16, delay: 0.1 },
    },
  };

  const photoVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 16, delay: 0.15 },
    },
  };

  return (
    <section
      id="home"
      className="w-full flex flex-col justify-between pb-3 pt-1 box-border overflow-hidden select-none"
      style={{ height: "calc(100dvh - var(--nav-h, 100px) - 1rem)" }}
    >
      {/* ================= HERO MAIN CONTAINER ================= */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative w-full flex-1 min-h-0 flex flex-col justify-between items-center overflow-hidden"
      >
        {/* BIG OVERLAPPING TEXT HEADER (MENAMPUNG SEMUA ELEMEN) */}
        <div className="relative w-full flex-1 min-h-0 flex flex-col justify-between items-center my-auto">
          {/* 1. Teks Kiri & Kanan dengan Foto di Tengah */}
          <div className="relative w-full flex-1 min-h-0 flex items-center justify-center my-auto">
            <div className="w-full grid grid-cols-12 items-center text-center font-heading font-bold leading-none tracking-tight text-[var(--text-primary)] uppercase">
              <div className="col-span-5 flex flex-col items-start pr-2 sm:pr-4 z-10">
                <motion.span
                  variants={textLeftVariants}
                  className="font-kenyan w-full text-right whitespace-nowrap text-[9vw] sm:text-[10vw] lg:text-[160px] tracking-[-0.02em]"
                >
                  FAJAR SETIA
                </motion.span>
                <motion.span
                  variants={textLeftVariants}
                  className="text-[18px] sm:text-[24px] font-satoshi font-medium tracking-wider text-[var(--text-primary)] uppercase mt-1 text-left self-start"
                >
                  FULLSTACK DEVELOPER
                </motion.span>
              </div>
              <span className="col-span-2" /> {/* Space Tengah Foto */}
              <motion.span
                variants={textRightVariants}
                className="font-kenyan col-span-5 text-left pl-2 sm:pl-4 z-10 whitespace-nowrap text-[9vw] sm:text-[10vw] lg:text-[160px] tracking-[0.15em]"
              >
                PAMBUDI
              </motion.span>
            </div>

            {/* Foto Badan Standing */}
            <motion.div
              variants={photoVariants}
              animate={{ y: [0, -8, 0] }}
              transition={{
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.8,
                },
              }}
              /* Ganti top-[68%] atau h-[clamp(...)] jika ingin sesuaikan tinggi foto manual */
              className="absolute top-[58%] md:top-[68%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none flex items-center justify-center overflow-visible h-[clamp(155px,35vh,420px)] md:h-[clamp(240px,64vh,506px)]"
            >
              {/* Glow halus di belakang foto */}
              <div className="absolute inset-0 m-auto w-[70%] md:w-[60%] h-[56%] rounded-full bg-transparent dark:bg-[#C81E23]/60 light:bg-[#C81E23]/95 blur-2xl md:blur-3xl -z-10 transition-all duration-500" />

              {/* Tag Image */}
              <img
                src={HeroFotoBody}
                alt="Fajar Setia Pambudi"
                className="h-full w-auto object-contain relative z-10"
              />
            </motion.div>
          </div>

          {/* 2. BOTTOM BAR (BUTTONS, SOCIALS, BADGE SEJAJAR & PERFECTLY CENTERED) */}
          <div className="relative w-full flex flex-col md:flex-row items-center md:items-end justify-between gap-6 z-10 shrink-0 mb-3 md:mb-5">
            {/* LEFT: BUTTONS */}
            <motion.div
              variants={itemVariants}
              className="text-center sm:text-left shrink-0 z-10"
            >
              {/* Tombol About Me & See Project */}
              <div className="flex items-center justify-center sm:justify-start gap-2.5">
                <motion.a
                  href="#about"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="bg-[var(--brand-primary)] text-white font-medium px-6 py-2.5 rounded-xl hover:opacity-90 transition-all shadow-sm text-[20px]"
                >
                  About Me
                </motion.a>

                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="bg-[var(--card-bg)] border border-[var(--border-color)] text-[var(--text-primary)] font-medium px-6 py-2.5 rounded-xl hover:border-[var(--text-primary)] transition-all text-[20px] shadow-xs"
                >
                  See Project
                </motion.a>
              </div>
            </motion.div>

            {/* CENTER: SOCIAL MEDIA LINKS (Absolute Center agar presisi di tengah layar & sejajar tombol) */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center gap-5 sm:gap-7 pb-2 md:pb-3 shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2 md:bottom-0 z-10"
            >
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      social.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="flex items-center gap-2 text-[var(--text-primary)] hover:opacity-70 transition-opacity"
                  >
                    <Icon size={18} strokeWidth={2} className="text-[var(--text-primary)]" />
                    <span className="text-sm sm:text-base font-medium text-[var(--text-primary)] whitespace-nowrap">
                      {social.label}
                    </span>
                  </a>
                );
              })}
            </motion.div>

            {/* RIGHT: CIRCULAR BADGE */}
            <motion.div
              variants={itemVariants}
              className="relative w-36 h-36 md:w-40 md:h-40 lg:w-44 lg:h-44 flex items-center justify-center shrink-0 z-10"
            >
              <motion.svg
                className="w-full h-full"
                viewBox="0 0 100 100"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                <path
                  id="circlePathHero"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  fill="none"
                />
                <text className="text-[9.5px] fill-[var(--text-primary)] tracking-[0.2em] font-medium uppercase">
                  <textPath href="#circlePathHero">
                    FAJARS • FULLSTACK DEVELOPER •
                  </textPath>
                </text>
              </motion.svg>

              <div className="absolute text-[var(--brand-primary)] text-3xl sm:text-4xl select-none">
                ✦
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
