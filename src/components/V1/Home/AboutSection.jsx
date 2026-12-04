import { motion } from "framer-motion";
import { Rocket, Code, Briefcase, Award } from "lucide-react";

export default function AboutSection({ listIconPro, listIconTech }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const dotVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "circOut" },
    },
  };

  return (
    <section
      id="about"
      className="relative px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            About{" "}
            <span className="bg-gradient-to-r from-green-400 to-green-500 text-transparent bg-clip-text">
              Me
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-green-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          <div
            className="absolute left-1/2 -translate-x-1/2 top-0 h-full hidden md:block pointer-events-none"
            style={{ width: "600px" }}
          >
            <svg
              className="w-full h-full"
              viewBox="0 0 600 1200"
              preserveAspectRatio="xMidYMid meet"
            >
              <motion.path
                d="M 300 80 C 450 150, 480 280, 400 400 C 320 520, 150 600, 200 750 C 250 900, 420 980, 300 1150"
                stroke="#12AD2B"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.8 }}
                viewport={{ once: true }}
                transition={{ duration: 4.5, ease: "easeInOut" }}
                style={{
                  filter:
                    "drop-shadow(0 0 8px rgba(18, 173, 43, 0.6)) drop-shadow(0 0 16px rgba(18, 173, 43, 0.4)) drop-shadow(0 0 24px rgba(18, 173, 43, 0.2))",
                }}
              />
            </svg>
          </div>

          <div className="space-y-10 md:space-y-15">
            <motion.div
              className="space-y-12 md:space-y-24 relative"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div
                variants={itemVariants}
                className="relative flex items-center justify-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="bg-gradient-to-r from-green-600 to-green-500 p-4 rounded-full shadow-lg shadow-green-500/50"
                >
                  <Rocket className="w-8 h-8 text-white" />
                </motion.div>
              </motion.div>

              <motion.div
                className="relative grid md:grid-cols-2 gap-8 items-center"
                variants={itemVariants}
              >
                <div className="md:text-right order-2 md:order-1">
                  <motion.div
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 hover:bg-white/10 transition-all duration-300"
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <div className="flex items-center gap-3 justify-center md:justify-end mb-4">
                      <h3 className="text-xl sm:text-2xl font-semibold text-white">
                        The Beginning
                      </h3>
                      <Code className="w-6 h-6 text-green-400" />
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      awal perjalanan saya di dunia pengembangan web dimulai
                      dengan belajar HTML, CSS, dan JavaScript. Saya membuat
                      proyek-proyek kecil untuk memahami dasar-dasar
                      pengembangan web.
                    </p>
                    <div className="mt-4 flex justify-center md:justify-end gap-2 flex-wrap">
                      {listIconPro
                        .filter(
                          (item) =>
                            item.id === 1 || item.id === 5 || item.id === 6,
                        )
                        .map((item, idx) => (
                          <motion.span
                            key={item.id}
                            className="flex items-center px-3 py-1 bg-green-500/20 rounded-full text-xs text-green-400"
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 + 0.3 }}
                          >
                            <span className="icon w-5 h-5">
                              <img
                                src={item.gambar}
                                alt="image"
                                className="w-5 h-5 object-contain"
                              />
                            </span>
                            <span className="text">{item.nama}</span>
                          </motion.span>
                        ))}
                    </div>
                  </motion.div>
                </div>
                <div className="order-1 md:order-2 flex justify-center md:justify-start">
                  <motion.div
                    className="w-4 h-4 bg-green-500 rounded-full shadow-lg shadow-green-500/50 ring-4 ring-green-500/20"
                    variants={dotVariants}
                  />
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="relative grid md:grid-cols-2 gap-8 items-center"
              >
                <div className="flex justify-center md:justify-end">
                  <motion.div
                    variants={dotVariants}
                    className="w-4 h-4 bg-green-400 rounded-full shadow-lg shadow-green-400/50 ring-4 ring-green-400/20"
                  ></motion.div>
                </div>
                <div>
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 hover:bg-white/10 transition-all duration-300 hover:scale-105"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Briefcase className="w-6 h-6 text-green-400" />
                      <h3 className="text-xl sm:text-2xl font-semibold text-white">
                        Professional Growth
                      </h3>
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      Saya pernah mengerjakan project e-commerce perkebunan pada
                      mata kuliah MPTI menggunakan HTML, CSS, Bootstrap,
                      JavaScript, PHP, dan MySQL. Selain itu, saya juga membuat
                      project mandiri berupa website kosan dengan React.js dan
                      Tailwind CSS di bagian frontend, C# sebagai backend, serta
                      PostgreSQL untuk database.
                    </p>
                    <div className="mt-4 flex gap-2 flex-wrap">
                      {listIconPro.map((item, idx) => (
                        <motion.span
                          key={item.id}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.05 + 0.3 }}
                          className="flex items-center px-3 py-1 bg-green-500/20 rounded-full text-xs text-green-400"
                        >
                          <span className="icon w-5 h-5">
                            <img src={item.gambar} alt="image" />
                          </span>
                          <span className="text">{item.nama}</span>
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="relative grid md:grid-cols-2 gap-8 items-center"
              >
                <div className="md:text-right order-2 md:order-1">
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 hover:bg-white/10 transition-all duration-300 hover:scale-105"
                  >
                    <div className="flex items-center gap-3 justify-center md:justify-end mb-4">
                      <h3 className="text-xl sm:text-2xl font-semibold text-white">
                        Technical Skills
                      </h3>
                      <Award className="w-6 h-6 text-green-400" />
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      Berfokus pada pengembangan web di sisi frontend dan
                      backend. Pada bagian frontend, menggunakan React.js,
                      Tailwind CSS, HTML, CSS, JavaScript, serta Bootstrap untuk
                      membangun tampilan yang responsif dan modern. Untuk
                      backend, berpengalaman dengan PHP dan C# (ASP.NET Core)
                      menggunakan basis data MySQL dan PostgreSQL. Juga terbiasa
                      menggunakan Git dan GitHub untuk version control, serta
                      memahami konsep API dan autentikasi JWT dalam pengembangan
                      aplikasi web.
                    </p>
                    <div className="mt-4 flex justify-center md:justify-end gap-2 flex-wrap">
                      {listIconTech.map((item, idx) => (
                        <motion.span
                          key={item.id}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.05 + 0.3 }}
                          className="flex items-center px-3 py-1 bg-green-500/20 rounded-full text-xs text-green-400"
                        >
                          <span className="icon w-5 h-5">
                            <img src={item.gambar} alt="image" />
                          </span>
                          <span className="text">{item.nama}</span>
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </div>
                <div className="order-1 md:order-2 flex justify-center md:justify-start">
                  <motion.div
                    variants={dotVariants}
                    className="w-4 h-4 bg-yellow-400 rounded-full shadow-lg shadow-yellow-400/50 ring-4 ring-yellow-400/20"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
