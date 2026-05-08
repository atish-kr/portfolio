import { motion } from "framer-motion"
import { Link } from "react-router-dom"

import {
  SiCplusplus,
  SiReact,
  SiPython,
  SiNodedotjs,
} from "react-icons/si"

const skills = [
  {
    name: "C++",
    icon: <SiCplusplus />
  },

  {
    name: "React",
    icon: <SiReact />
  },

  {
    name: "Python",
    icon: <SiPython />
  },

  {
    name: "Node.js",
    icon: <SiNodedotjs />
  },
]

function Skills() {
  return (

    <section
      id="skills"
      className="pt-24 pb-10 px-6 text-white"
    >

      <div className="max-w-6xl mx-auto">

        {/* HEADING */}

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}

          className="text-5xl md:text-6xl font-black
          text-center mb-16
          bg-gradient-to-r from-cyan-400 to-purple-500
          bg-clip-text text-transparent"
        >
          Skills
        </motion.h2>

        {/* SKILLS GRID */}

        <div
          className="grid grid-cols-2 md:grid-cols-4
          gap-6 max-w-4xl mx-auto"
        >

          {skills.map((skill, index) => (

            <motion.div
              key={index}

              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}

              transition={{
                duration: 0.5,
                delay: index * 0.1
              }}

              viewport={{ once: true }}

              className="group relative
              bg-white/5 border border-white/10
              rounded-[28px] h-32
              flex flex-col items-center justify-center
              backdrop-blur-xl overflow-hidden
              hover:border-cyan-400 hover:-translate-y-3
              transition duration-500"
            >

              {/* HOVER BG */}

              <div
                className="absolute inset-0 opacity-0
                group-hover:opacity-100
                bg-cyan-400/10
                transition duration-500"
              />

              {/* ICON */}

              <div
                className="text-5xl text-cyan-400 relative z-10
                group-hover:scale-110 group-hover:rotate-6
                transition duration-500 mb-3"
              >
                {skill.icon}
              </div>

              {/* NAME */}

              <div
                className="text-base text-gray-300 font-medium
                relative z-10"
              >
                {skill.name}
              </div>

            </motion.div>

          ))}

        </div>

        {/* BUTTON */}

        <div className="text-center mt-12">

          <Link
            to="/skills"
            className="inline-block
            bg-gradient-to-r from-cyan-400 to-purple-500
            px-8 py-4 rounded-2xl
            text-black font-semibold
            hover:scale-105 transition duration-300"
          >
            Explore All Skills
          </Link>

        </div>

      </div>

    </section>

  )
}

export default Skills