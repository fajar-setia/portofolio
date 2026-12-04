import { motion } from "framer-motion";
import { Download } from "lucide-react";
import CVPreview from "../../../assets/cv/fajar-setia-pambudi.png";

const CVfile = "/cv/CV.pdf";

export default function CVModal({ showCV, setShowCV }) {
  if (!showCV) return null;
  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 backdrop-blur-sm transition-opacity duration-300 h-screen">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="bg-zinc-900 border border-green-700/50 rounded-4xl shadow-2xl max-w-xl w-lg mx-auto relative text-center max-h-[100vh] flex flex-col sm:mx-6 lg:mx-8 p-6 sm:p-8"
      >
        <button
          onClick={() => setShowCV(false)}
          className="absolute top-2 right-2 sm:top-4 sm:right-4 text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10 z-10"
          aria-label="Close CV Download Popup"
        >
          &times;
        </button>

        <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 border-b border-green-700/50 pb-2">
          Pratinjau CV
        </h3>

        <div className="flex-grow overflow-y-auto pr-1">
          <img
            src={CVPreview}
            alt="Pratinjau CV Fajar Setia Pambudi"
            loading="lazy"
            className="max-w-full mx-auto shadow-lg border border-zinc-700"
          />
        </div>

        <a
          href={CVfile}
          download="Fajar_Setia_Pambudi_CV.pdf"
          target="_blank"
          className="group bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white px-8 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-green-500/40 hover:shadow-xl hover:shadow-green-500/60 w-full mt-4"
          onClick={() => {
            setTimeout(() => setShowCV(false), 500);
          }}
        >
          <Download className="w-5 h-5 group-hover:scale-110 transition-transform" />
          Download Versi PDF Lengkap
        </a>
      </motion.div>
    </div>
  );
}