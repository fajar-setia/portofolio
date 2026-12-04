import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, Github, X, Tag } from "lucide-react";

export default function ProjectsSection({ socialLinks, Data = [] }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const closeModal = () => setSelectedProject(null);

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, type: "spring", damping: 10, stiffness: 100 } },
  };

  return (
    <section id="projects" className="relative px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24">
      <div className="max-w-7xl py-10 mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            My Recent <span className="bg-gradient-to-r from-green-400 to-green-500 text-transparent bg-clip-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-green-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Here are a few projects I've worked on recently. Want to see more? <a href={socialLinks[0].href} className="text-green-400 hover:underline">Check out my GitHub.</a>
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {Data.map((project, index) => (
            <motion.div key={project.id || index} variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(52, 211, 153, 0.2)", transition: { duration: 0.3 } }} className="bg-zinc-800/70 backdrop-blur-md border border-zinc-700/50 rounded-2xl p-6 sm:p-8 transition-all duration-300 flex flex-col shadow-xl">
              <img src={project.image} alt={project.title} className="w-full h-48 object-cover rounded-xl mb-6 shadow-lg border border-zinc-700/50" loading="lazy" />
              <h3 className="text-2xl font-extrabold text-white mb-3 text-center">{project.title}</h3>
              <p className="text-gray-400 text-justify leading-relaxed flex-grow mb-4">{project.description}</p>
              
              <div className="mt-4 flex gap-2 flex-wrap items-center justify-center border-t border-zinc-700/50 pt-4">
                {project.tools?.map((item, idx) => (
                  <motion.span key={item.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.05 + 0.3 }} className="flex items-center gap-1 px-3 py-1 bg-green-500/20 rounded-full text-xs text-green-400 font-medium">
                    <span className="w-4 h-4 flex items-center justify-center"><img src={item.image} alt={item.title} className="w-full h-full object-contain" /></span>
                    <span className="text-white/80">{item.title}</span>
                  </motion.span>
                ))}
              </div>

              <div className="flex gap-4 mt-6 items-center justify-center">
                <a onClick={() => setSelectedProject(project)} className="bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white px-5 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-green-500/40 hover:shadow-xl hover:shadow-green-500/60 cursor-pointer">
                  View Details <Rocket className="w-4 h-4" />
                </a>
                <a href={project.github || "#"} target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-white/20 px-5 py-3 text-green-400 rounded-xl font-semibold flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-green-500/40 gap-2">
                  View Code
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        
        <AnimatePresence>
          {selectedProject && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-[100] p-4" onClick={closeModal}>
              <motion.div initial={{ scale: 0.95, opacity: 0, y: 50 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 50 }} transition={{ duration: 0.4, ease: "easeOut", damping: 20, stiffness: 300 }} onClick={(e) => e.stopPropagation()} className="bg-zinc-800 border-2 border-green-600/50 py-6 px-6 rounded-4xl shadow-2xl shadow-green-500/20 max-w-4xl w-full">
                <motion.div className="bg-zinc-900 rounded-4xl w-full p-8 text-white relative overflow-y-auto max-h-[90vh] shadow-2xl shadow-green-500/20" onClick={(e) => e.stopPropagation()}>
                  <button className="absolute top-4 right-4 p-2 rounded-full text-gray-400 bg-zinc-800 hover:bg-zinc-700 hover:text-white transition-colors z-10" onClick={closeModal}>
                    <X className="w-6 h-6" />
                  </button>

                  <div className="border-b border-zinc-700/50 pb-4 mb-6">
                    <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-green-600">{selectedProject.title}</h2>
                    {selectedProject.tools && (
                      <div className="flex flex-wrap gap-4 mt-2 text-gray-400 text-sm items-center">
                        <Tag className="w-7 h-7 text-green-500" />
                        {selectedProject.tools.map((tool, index) => (
                          <span key={tool.id || index} className="flex px-3 py-1.5 bg-green-500/10 rounded-full font-medium justify-center items-center">
                            <span className="w-7 h-7 flex items-center justify-center"><img src={tool.image} alt={tool.title} className="w-full h-full object-contain" loading="lazy" /></span>
                            <span className="ml-2">{tool.title}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-200 mb-2">Project Overview</h3>
                    <p className="text-gray-300 whitespace-pre-line leading-relaxed">{selectedProject.fullDescription || selectedProject.description}</p>
                  </div>

                  <div className="flex gap-4 border-t border-zinc-700/50 pt-4 items-center justify-center">
                    {selectedProject.githubBe && (
                      <a href={selectedProject.githubBe} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg font-semibold transition-colors shadow-md shadow-green-500/30">
                        Code Backend <Github className="w-4 h-4" />
                      </a>
                    )}
                    {selectedProject.githubFe && (
                      <a href={selectedProject.githubFe} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg font-semibold transition-colors shadow-md shadow-green-500/30">
                        Code Frontend <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  {selectedProject.screenshots && selectedProject.screenshots.length > 0 ? (
                    <div className="mt-4 pt-4 border-t border-zinc-700/50">
                      <h3 className="text-xl font-bold text-gray-200 mb-4">Screenshots ({selectedProject.screenshots.length})</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {selectedProject.screenshots.map((shot, idx) => (
                          <motion.div key={shot.id || idx} className="bg-zinc-800 rounded-xl overflow-hidden shadow-lg border border-zinc-700/70" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }}>
                            <img src={shot.src || shot.image} alt={shot.caption || shot.description} className="w-full h-auto object-cover border-b border-zinc-700/70" loading="lazy" />
                            <p className="p-3 text-sm text-gray-400 text-center italic">{shot.caption || shot.description}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-400 italic mt-4 border-t border-zinc-700/50 pt-4">No detailed screenshots available for this project.</p>
                  )}
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}