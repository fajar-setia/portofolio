import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, RotateCw } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  // Reset flip state saat modal dibuka (selalu tampilkan halaman info dulu)
  useEffect(() => {
    if (isOpen) {
      setIsFlipped(false);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-4">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* 3D FLIP CONTAINER */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative w-full max-w-[620px] h-[340px] sm:h-[380px] z-10 select-none [perspective:1200px]"
          >
            {/* FLIP CARD MOTION WRAPPER */}
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              className="w-full h-full relative [transform-style:preserve-3d] rounded-none"
            >
              {/* ================= SISI 1: INFO KONTAK (TAMPILAN AWAL) ================= */}
              <div className="absolute inset-0 w-full h-full bg-white text-black p-6 sm:p-10 shadow-2xl border border-black/10 flex flex-col justify-between rounded-none [backface-visibility:hidden] overflow-hidden">
                {/* CLOSE BUTTON (Square Box X) */}
                <button
                  onClick={onClose}
                  aria-label="Close Modal"
                  className="absolute top-5 right-5 w-8 h-8 sm:w-9 sm:h-9 border border-black text-black flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer z-30 rounded-none"
                >
                  <X size={18} strokeWidth={2} />
                </button>

                {/* TOP LEFT HEADER */}
                <div className="pr-12">
                  <h2 className="font-kenyan text-2xl sm:text-4xl font-bold text-[#A6171B] uppercase tracking-wide leading-none">
                    FAJAR SETIA PAMBUDI
                  </h2>
                  <p className="text-sm sm:text-lg text-gray-800 font-medium mt-1">
                    FullStack Developer
                  </p>
                </div>

                {/* BOTTOM LEFT CONTACT LINKS */}
                <div className="space-y-2.5 relative z-10 max-w-[340px] sm:max-w-[400px]">
                  <div>
                    <span className="text-xs font-semibold text-gray-700 block">
                      Email
                    </span>
                    <a
                      href="mailto:fajarsetiapambudi@email.com"
                      className="text-xs sm:text-sm text-black hover:text-[#A6171B] underline font-medium block truncate"
                    >
                      fajarsetiapambudi@email.com
                    </a>
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-gray-700 block">
                      LinkedIn
                    </span>
                    <a
                      href="https://www.linkedin.com/in/fajarsetiapambudi"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm text-black hover:text-[#A6171B] underline font-medium block truncate"
                    >
                      https://www.linkedin.com/in/fajarsetiapambudi
                    </a>
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-gray-700 block">
                      Github
                    </span>
                    <a
                      href="https://github.com/fajarsetiapambudi"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm text-black hover:text-[#A6171B] underline font-medium block truncate"
                    >
                      https://github.com/fajarsetiapambudi
                    </a>
                  </div>
                </div>

                {/* ROTATING BADGE DECORATION (BOTTOM RIGHT) */}
                <div className="absolute -bottom-16 -right-16 w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center pointer-events-none opacity-90 z-0">
                  <motion.svg
                    className="w-full h-full"
                    viewBox="0 0 100 100"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 15,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <path
                      id="modalCirclePathInfo"
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                      fill="none"
                    />
                    <text className="text-[9.5px] fill-black tracking-[0.2em] font-medium uppercase">
                      <textPath href="#modalCirclePathInfo">
                        FAJARS • FULLSTACK DEVELOPER •
                      </textPath>
                    </text>
                  </motion.svg>

                  <div className="absolute text-[#A6171B] text-3xl sm:text-4xl select-none">
                    ✦
                  </div>
                </div>
              </div>

              {/* ================= SISI 2: NAMA MINIMALIS (TAMPILAN SETELAH FLIP) ================= */}
              <div className="absolute inset-0 w-full h-full bg-white text-black p-6 sm:p-10 shadow-2xl border border-black/10 flex flex-col justify-center items-center text-center rounded-none [backface-visibility:hidden] [transform:rotateY(180deg)]">
                {/* CLOSE BUTTON (Square Box X) */}
                <button
                  onClick={onClose}
                  aria-label="Close Modal"
                  className="absolute top-5 right-5 w-8 h-8 sm:w-9 sm:h-9 border border-black text-black flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer z-30 rounded-none"
                >
                  <X size={18} strokeWidth={2} />
                </button>

                {/* CENTER NAME & TITLE */}
                <div className="space-y-1">
                  <h2 className="font-kenyan text-3xl sm:text-5xl md:text-6xl font-bold text-[#A6171B] uppercase tracking-wide leading-tight">
                    FAJAR SETIA PAMBUDI
                  </h2>
                  <p className="text-base sm:text-xl text-gray-800 font-medium">
                    FullStack Developer
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* DEDICATED FLIP BUTTON (DI BAWAH MODAL) */}
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setIsFlipped(!isFlipped)}
            className="mt-6 z-20 flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 py-2.5 rounded-full font-medium text-xs sm:text-sm backdrop-blur-md transition-all cursor-pointer shadow-md hover:scale-105"
          >
            <RotateCw size={15} />
            <span>Flip Card</span>
          </motion.button>
        </div>
      )}
    </AnimatePresence>
  );
}
