import { motion } from "framer-motion";

export default function SkillsSection({ listIconTech }) {
  const containerSkills = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemSkills = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        type: "spring",
        damping: 10,
        stiffness: 100,
      },
    },
  };

  return (
    <section
      id="skills"
      className="relative xl:px-6 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24 bg-transparent"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            My{" "}
            <span className="bg-gradient-to-r from-green-400 to-green-500 text-transparent bg-clip-text">
              Skills
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-green-500 mx-auto"></div>
        </div>
        <motion.div
          variants={containerSkills}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-4"
        >
          {listIconTech.map((item) => (
            <motion.div
              key={item.id}
              variants={itemSkills}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 hover:bg-white/10 transition-all duration-300 flex items-center justify-center-safe gap-10"
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 0px 15px rgba(52, 211, 153, 0.4)",
                transition: { duration: 0.2 },
              }}
            >
              <img
                src={item.gambar}
                alt={item.nama}
                className="w-16 h-16 mb-4"
                loading="lazy"
              />
              <div className="flex flex-col">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {item.nama}
                </h3>
                <p className="text-gray-400">{item.ket}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
