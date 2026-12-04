import { motion } from "framer-motion";
import { Rocket, Download, ArrowDown } from "lucide-react";
import Foto from "../../../assets/logo/foto_aku_3.jpg";

export default function HeroSection({ socialLinks, setShowCV }) {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", duration: 3.0 } },
  };

  const imageTween = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { type: "tween", duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section id="home" className="relative min-h-screen px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center py-8">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            animate="show"
            className="flex flex-col items-center md:items-start text-center md:text-left space-y-6 order-2 md:order-1"
          >
            <motion.h4 variants={item} className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white leading-tight">
              Hi, I'm <span className="bg-gradient-to-r from-green-400 via-green-500 to-zinc-200 text-transparent bg-clip-text animate-pulse">fajar setia pambudi</span>
            </motion.h4>

            <motion.p variants={item} className="text-lg sm:text-xl lg:text-2xl text-gray-200 max-w-2xl">
              Junior Developer
            </motion.p>

            <motion.p variants={item} className="text-sm sm:text-base lg:text-lg text-gray-400 max-w-xl leading-relaxed">
              I craft beautiful digital experiences with clean code and elegant design. Passionate about building products that make a difference.
            </motion.p>

            <motion.div variants={item} className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto pt-4">
              <motion.button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(34,197,94,0.5)" }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="group bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-green-500/40 hover:shadow-xl hover:shadow-green-500/60 w-full sm:w-auto"
              >
                View My Work
                <Rocket className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                onClick={() => setShowCV(true)}
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(34,197,94,0.5)" }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="bg-white/10 hover:bg-white/20 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 backdrop-blur-sm border border-white/10 hover:border-white/20 w-full sm:w-auto"
              >
                Download CV
                <Download className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
            </motion.div>

            <div className="flex gap-3 sm:gap-4 justify-center md:justify-start pt-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  target={social.label === "Email" ? "_self" : "_blank"}
                  className="bg-white/5 hover:bg-white/10 p-3 sm:p-4 rounded-xl transition-all duration-300 backdrop-blur-sm border border-white/10 hover:border-white/20 hover:scale-110 group"
                >
                  <social.icon className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-green-400 transition-colors" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            variants={imageTween}
            className="flex items-center justify-center relative order-1 md:order-2 py-12 md:py-0"
          >
            <div className="absolute w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 bg-green-500/20 blur-3xl rounded-full"></div>
            <img src={Foto} alt="fajar setia pambudi" className="relative z-10 w-40 h-40 sm:w-56 sm:h-56 md:w-115 md:h-115 object-cover rounded-full border-2 border-green-800 shadow-2xl hover:scale-105 hover:shadow-green-400/60 transition-all duration-500 ease-out" loading="lazy" />
          </motion.div>
        </div>
      </div>

      <div className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-gray-500" />
      </div>
      <div className="absolute top-10 left-0 sm:top-20 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 bg-green-500/25 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-10 right-0 sm:bottom-20 sm:right-10 w-48 h-48 sm:w-72 sm:h-72 bg-green-400/20 rounded-full blur-3xl -z-10"></div>
    </section>
  );
}