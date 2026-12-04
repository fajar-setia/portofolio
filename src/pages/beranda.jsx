import { useState, useEffect } from "react";
import { initialData } from "./data";
import { Github, Linkedin, Mail, Instagram, Facebook } from "lucide-react";
import StarField from "../components/V1/bgComponent/StarField";
import Lenis from "lenis";

// Komponen (Sesuaikan dengan path folder Anda)
import HeroSection from "../components/V1/Home/HeroSection";
import AboutSection from "../components/V1/Home/AboutSection";
import SkillsSection from "../components/V1/Home/SkillsSection";
import ProjectsSection from "../components/V1/Home/ProjectsSection";
import ContactSection from "../components/V1/Home/ContactSection";
import CVModal from "../components/V1/Home/CVModal";

// Import Gambar
import Tools1 from "../assets/tools/tools1.svg"; 
import Tools2 from "../assets/tools/tools2.svg"; 
import Tools3 from "../assets/tools/tools3.svg"; 
import Tools4 from "../assets/tools/tools4.svg"; 
import HTML from "../assets/tools/html.svg"; 
import CSS from "../assets/tools/css.svg";
import PHP from "../assets/tools/php.svg";
import MYSQL from "../assets/tools/MYSQL.svg";
import POSTGRES from "../assets/tools/POSTGRES.svg";
import GIT from "../assets/tools/git.svg";
import GITHUB from "../assets/tools/github.svg";
import NODE from "../assets/tools/node.svg";
import BOOTSTRAP from "../assets/tools/bootstrap.svg";

export default function Beranda() {
  const [showCV, setShowCV] = useState(false);

  useEffect(() => {
      const lenis = new Lenis(
        { 
          lerp: 0.05, 
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 1.5,
        }
      );
      window.__lenis = lenis;
  
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
  
      return () => {
        window.__lenis = null;
        lenis.destroy();
      };
    }, []);

  const listIconPro = [
    { id: 1, gambar: Tools1, nama: "JavaScript", ket: "language" },
    { id: 2, gambar: Tools2, nama: "React", ket: "framework Js" },
    { id: 3, gambar: Tools3, nama: "tailwindcss", ket: "CSS Framework" },
    { id: 4, gambar: Tools4, nama: "C sharp", ket: "language" },
    { id: 5, gambar: HTML, nama: "HTML", ket: "markup language" },
    { id: 6, gambar: CSS, nama: "CSS", ket: "style sheet language" },
    { id: 7, gambar: PHP, nama: "PHP", ket: "language" },
    { id: 8, gambar: MYSQL, nama: "MySQL", ket: "database" },
    { id: 9, gambar: POSTGRES, nama: "PostgreSQL", ket: "database" },
    { id: 10, gambar: BOOTSTRAP, nama: "BOOTSTRAP", ket: "CSS Framework" },
  ];

  const listIconTech = [
    ...listIconPro.slice(0, 9), // Mengambil data 1-9 dari listIconPro
    { id: 10, gambar: GIT, nama: "Git", ket: "version control" },
    { id: 11, gambar: GITHUB, nama: "GitHub", ket: "repository hosting" },
    { id: 12, gambar: NODE, nama: "Node.js", ket: "runtime environment" },
  ];

  const socialLinks = [
    { icon: Github, href: "https://github.com/fajar-setia", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/setia72/", label: "LinkedIn" },
    { icon: Mail, href: "#contact", label: "Email" },
    { icon: Instagram, href: "https://www.instagram.com/fajarpambudiii_/?next=%2Ffajarpambudiii_%2F", label: "Instagram" },
    { icon: Facebook, href: "https://web.facebook.com/fajar.setia.3998263", label: "Facebook" },
  ];

  return (
    <div className="min-h-screen bg-black overflow-hidden relative">
      <StarField starCount={280} glowColor="34, 197, 94" glowIntensity={0.15} />
      
      <HeroSection socialLinks={socialLinks} setShowCV={setShowCV} />
      
      <CVModal showCV={showCV} setShowCV={setShowCV} />
      
      <AboutSection listIconPro={listIconPro} listIconTech={listIconTech} />
      
      <SkillsSection listIconTech={listIconTech} />
      
      <ProjectsSection socialLinks={socialLinks} Data={initialData} />
      
      <ContactSection socialLinks={socialLinks} />
    </div>
  );
}