import { useState } from "react";
import { Mail, Download } from "lucide-react";
import { motion } from "framer-motion";

import HeroFoto from "../../../assets/logo/foto_aku_3.jpg";
import Lanyard from "../Lanyard/Lanyard";
import { LANYARD_CONFIG } from "../Lanyard/lanyardConfig";
import { preloadLanyardAssets } from "../Lanyard/preload";
import ContactModal from "../ContactModal";

preloadLanyardAssets([HeroFoto]);

export default function AboutSection() {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  return (
    <section
      id="about"
      className="w-full flex flex-col justify-center items-center py-2 box-border overflow-hidden select-none"
      style={{ minHeight: "calc(100dvh - var(--nav-h, 84px) - 2rem)" }}
    >
      <div className="w-full bg-[#181514] text-white rounded-[28px] sm:rounded-[36px] p-6 sm:p-10 lg:p-12 relative overflow-hidden shadow-2xl border border-white/10 flex flex-col lg:grid lg:grid-cols-12 gap-8 items-center justify-between my-auto min-h-[540px]">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-4 flex flex-col justify-center items-start text-left w-full h-full py-2">
          <div>
            <h2 className="font-satoshi font-medium text-4xl sm:text-5xl md:text-6xl tracking-tight text-white">
              [About Me.]
            </h2>
            
            <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-snug mt-4">
              Hi, I’m <strong className="text-white font-bold">Fajar Setia Pambudi</strong>
              <br />
              I build digital products from frontend to backend
            </p>
          </div>
        </div>

        {/* CENTER COLUMN (Lanyard 3D Card) */}
        <div className="lg:col-span-4 flex justify-center items-center relative my-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-white shadow-[0_28px_80px_rgba(0,0,0,0.38)] ring-1 ring-black/5 aspect-[1/1.42] w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px]"
          >
            <Lanyard
              position={[0, 0, 11]}
              gravityStrength={LANYARD_CONFIG.gravityStrength}
              strapWidth={LANYARD_CONFIG.strapWidth}
              strapColor="#A6171B"
              frontImage={HeroFoto}
              backImage={HeroFoto}
            />
          </motion.div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-4 flex flex-col justify-center items-start text-left w-full h-full py-2">
          <div className="space-y-6 max-w-sm text-left">
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              From interface to server-side logic, I enjoy turning ideas into functional, scalable, and well-crafted experiences.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <button
                onClick={() => setContactModalOpen(true)}
                className="flex items-center gap-2 bg-[var(--brand-primary)] hover:opacity-90 text-white px-5 sm:px-6 py-2.5 rounded-xl font-medium text-[20px] transition-all shadow-md cursor-pointer"
              >
                <Mail size={18} />
                Contact
              </button>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/30 px-5 sm:px-6 py-2.5 rounded-xl font-medium text-[20px] transition-all"
              >
                <Download size={18} />
                Resume
              </a>
            </div>
          </div>
        </div>

      </div>

      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
    </section>
  );
}
