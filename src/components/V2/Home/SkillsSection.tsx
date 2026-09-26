import { motion } from "framer-motion";
import { tools } from "../../../pages/data";
import OrbitImages from "../OrbitImages/OrbitImages";

export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Frontend Development",
      description:
        "Crafting interactive, responsive, and performant user interfaces.",
      skills: [
        "React.js",
        "Vue.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "Bootstrap",
        "HTML5/CSS3",
      ],
    },
    {
      title: "Backend & Database",
      description:
        "Building scalable APIs, server logic, and robust database architectures.",
      skills: [
        "Node.js",
        "Laravel (PHP)",
        ".NET / C#",
        "MySQL",
        "PostgreSQL",
        "SQLite",
        "REST APIs",
      ],
    },
    {
      title: "Tools & Ecosystem",
      description:
        "Development tools, version control, and workflow optimization.",
      skills: ["Git", "GitHub", "Vite", "Swagger", "Postman", "JWT Auth"],
    },
  ];

  return (
    <section id="skills" className="w-full py-16 select-none overflow-hidden">
      {/* HEADER SECTION */}
      <div className="mb-8">
        <h2 className="font-satoshi font-medium text-4xl sm:text-5xl md:text-6xl text-[var(--text-primary)] tracking-tight">
          [Skills.]
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 max-w-lg">
          Technologies and tools I use to bring ideas to life.
        </p>
      </div>

      <div className="relative w-full h-[230px] sm:h-[290px] mb-12 overflow-hidden rounded-[28px]">
        <OrbitImages
          images ={tools.map((tool) => tool.image)}
          altPrefix="Technology logo"
          shape="ellipse"
          radiusX={430}
          radiusY={88}
          rotation={-8}
          duration={30}
          itemSize={68}
          showPath
          pathColor="var(--text-secondary)"
          pathWidth={1.5}
          responsive
          className="-translate-y-[calc(50%-115px)] sm:-translate-y-[calc(50%-145px)]"
        />
      </div>

      {/* ================= 2. GRID KARTU SKILL ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-[24px] p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[var(--text-primary)]/30 transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--brand-primary)] transition-colors">
                  {category.title}
                </h3>
                <span className="w-2 h-2 rounded-full bg-[var(--brand-primary)]" />
              </div>

              <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-6">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-medium bg-[var(--bg-main)] text-[var(--text-primary)] border border-[var(--border-color)] px-3 py-1.5 rounded-xl hover:bg-[var(--brand-primary)] hover:text-white hover:border-[var(--brand-primary)] transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
