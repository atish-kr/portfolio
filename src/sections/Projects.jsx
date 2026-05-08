import { motion } from "framer-motion"
import { Link } from "react-router-dom"

const projects = [
  {
    title: "Society Management Platform",

    description:
      "A full stack platform for managing notices, complaints, polls and society activities.",

    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",

    tech: ["React", "Node.js", "SQL"],

    github: "https://github.com/yourgithub",

    live: "https://yourwebsite.com",
  },

  {
    title: "Rent-a-Thing",

    description:
      "A modern platform for renting and buying second-hand products with clean UI.",

    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",

    tech: ["React", "Express", "SQL"],

    github: "https://github.com/yourgithub",

    live: "https://yourwebsite.com",
  },

  {
    title: "AI Projects",

    description:
      "Exploring AI powered tools, automations and intelligent applications.",

    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",

    tech: ["Python", "AI", "APIs"],

    github: "https://github.com/yourgithub",

    live: "https://yourwebsite.com",
  },
]

function Projects() {
  return (
    <section
      id="projects"
      className="pt-10 pb-24 px-6 text-white"
    >

      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-black text-center mb-20
          bg-gradient-to-r from-cyan-400 to-purple-500
          bg-clip-text text-transparent"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">

          {projects.map((project, index) => (

            <motion.div
              key={index}

              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}

              transition={{
                duration: 0.6,
                delay: index * 0.2
              }}

              viewport={{ once: true }}

              className="group relative bg-white/5 border border-white/10
              rounded-[35px] overflow-hidden backdrop-blur-xl
              hover:border-cyan-400 hover:-translate-y-4
              transition duration-500"
            >

              <div className="overflow-hidden relative">

                <img
                  src={project.image}
                  alt={project.title}
                  className="h-64 w-full object-cover
                  group-hover:scale-110 transition duration-700"
                />

                <div
                  className="absolute inset-0 bg-gradient-to-t
                  from-black/80 to-transparent"
                />

              </div>

              <div className="p-8">

                <h3 className="text-3xl font-bold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-8 mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mb-8">

                  {project.tech.map((item, i) => (

                    <span
                      key={i}
                      className="bg-cyan-400/10 text-cyan-400
                      px-4 py-2 rounded-full text-sm border border-cyan-400/20"
                    >
                      {item}
                    </span>

                  ))}

                </div>

                <div className="flex gap-4 flex-wrap">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-cyan-400 to-purple-500
                    px-6 py-3 rounded-2xl text-black font-semibold
                    hover:scale-105 transition duration-300"
                  >
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-cyan-400 px-6 py-3 rounded-2xl
                    text-cyan-400 font-semibold
                    hover:bg-cyan-400 hover:text-black
                    transition duration-300"
                  >
                    Live Demo
                  </a>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

        <div className="text-center mt-14">

          <Link
            to="/projects"
            className="text-cyan-400 font-semibold text-lg
            hover:text-purple-400 transition duration-300"
          >
            View Detailed Projects →
          </Link>

        </div>

      </div>

    </section>
  )
}

export default Projects