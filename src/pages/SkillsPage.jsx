import { motion } from "framer-motion"

import {
  SiCplusplus,
  SiJavascript,
  SiPython,
  SiMysql,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiGit,
  SiGithub,
  SiPostman,
} from "react-icons/si"
import { VscVscode } from "react-icons/vsc"

const skillCategories = [
  {
    title: "Languages",
    skills: [
      { name: "C++", icon: <SiCplusplus /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "Python", icon: <SiPython /> },
      { name: "SQL", icon: <SiMysql /> },
    ],
  },

  {
    title: "Frontend",
    skills: [
      { name: "React", icon: <SiReact /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    ],
  },

  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: <SiNodedotjs /> },
    ],
  },

  {
    title: "Tools",
    skills: [
      { name: "Git", icon: <SiGit /> },
      { name: "GitHub", icon: <SiGithub /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "VS Code", icon: <VscVscode /> },
    ],
  },
]

const progressSkills = [
  {
    name: "C++ & DSA",
    level: "85%",
    width: "85%",
  },

  {
    name: "Problem Solving",
    level: "80%",
    width: "80%",
  },

  {
    name: "React",
    level: "70%",
    width: "70%",
  },

  {
    name: "Python",
    level: "75%",
    width: "75%",
  },
]

function SkillsPage() {
  return (

    <div className="min-h-screen text-white px-6 py-32">

      <div className="max-w-7xl mx-auto">

        {/* HEADING */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >

          <h1
            className="text-6xl md:text-7xl font-black mb-8
            bg-gradient-to-r from-cyan-400 to-purple-500
            bg-clip-text text-transparent"
          >
            Skills & Expertise
          </h1>

          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-9">

            A combination of problem solving, development,
            and modern technologies that I continuously explore
            and improve every day.

          </p>

        </motion.div>

        {/* SKILL CATEGORIES */}

        <div className="space-y-16 mb-28">

          {skillCategories.map((category, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >

              <h2
                className="text-4xl font-bold mb-10
                bg-gradient-to-r from-cyan-400 to-purple-500
                bg-clip-text text-transparent"
              >
                {category.title}
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

                {category.skills.map((skill, i) => (

                  <div
                    key={i}
                    className="group bg-white/5 border border-white/10
                    rounded-[30px] h-44 flex flex-col items-center justify-center
                    backdrop-blur-xl hover:border-cyan-400
                    hover:-translate-y-3 transition duration-500"
                  >

                    <div
                      className="text-6xl text-cyan-400 mb-4
                      group-hover:scale-110 transition duration-500"
                    >
                      {skill.icon}
                    </div>

                    <h3 className="text-xl font-semibold text-gray-300">
                      {skill.name}
                    </h3>

                  </div>

                ))}

              </div>

            </motion.div>

          ))}

        </div>

        {/* CURRENTLY EXPLORING */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-28"
        >

          <h2
            className="text-4xl font-bold mb-10
            bg-gradient-to-r from-cyan-400 to-purple-500
            bg-clip-text text-transparent"
          >
            Currently Exploring
          </h2>

          <div className="flex flex-wrap gap-5">

            {[
              "Advanced DSA",
              "Full Stack Development",
              "AI Integrations",
              "System Design",
              "Modern UI/UX",
              "Backend Architectures",
            ].map((item, index) => (

              <div
                key={index}
                className="bg-white/5 border border-white/10
                px-6 py-4 rounded-2xl text-lg
                hover:border-cyan-400 hover:-translate-y-2
                transition duration-300"
              >
                {item}
              </div>

            ))}

          </div>

        </motion.div>

        {/* TECHNICAL STRENGTHS */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-28"
        >

          <h2
            className="text-4xl font-bold mb-12
            bg-gradient-to-r from-cyan-400 to-purple-500
            bg-clip-text text-transparent"
          >
            Technical Strengths
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {progressSkills.map((skill, index) => (

              <div
                key={index}
                className="bg-white/5 border border-white/10
                rounded-[30px] p-8 backdrop-blur-xl
                hover:border-cyan-400 transition duration-500"
              >

                <div className="flex justify-between mb-5">

                  <h3 className="text-2xl font-semibold text-gray-300">
                    {skill.name}
                  </h3>

                  <span className="text-cyan-400 font-bold text-lg">
                    {skill.level}
                  </span>

                </div>

                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">

                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: skill.width }}
                    transition={{ duration: 1.2 }}
                    viewport={{ once: true }}
                    className="h-full rounded-full
                    bg-gradient-to-r from-cyan-400 to-purple-500"
                  />

                </div>

              </div>

            ))}

          </div>

        </motion.div>

        {/* CODING PROFILES */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <h2
            className="text-4xl font-bold mb-12
            bg-gradient-to-r from-cyan-400 to-purple-500
            bg-clip-text text-transparent"
          >
            Coding Profiles
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div
              className="bg-white/5 border border-white/10
              rounded-[30px] p-10 backdrop-blur-xl
              hover:border-cyan-400 hover:-translate-y-3
              transition duration-500"
            >

              <h3 className="text-3xl font-black text-cyan-400 mb-4">
                969
              </h3>

              <p className="text-2xl font-semibold mb-3">
                CodeChef Rating
              </p>

              <p className="text-gray-400 leading-7">
                Actively practicing Competitive Programming
                and improving problem solving skills.
              </p>

            </div>

            <div
              className="bg-white/5 border border-white/10
              rounded-[30px] p-10 backdrop-blur-xl
              hover:border-cyan-400 hover:-translate-y-3
              transition duration-500"
            >

              <h3 className="text-3xl font-black text-cyan-400 mb-4">
                300+
              </h3>

              <p className="text-2xl font-semibold mb-3">
                DSA Problems
              </p>

              <p className="text-gray-400 leading-7">
                Solved across different coding platforms
                focusing on logic and optimization.
              </p>

            </div>

            <div
              className="bg-white/5 border border-white/10
              rounded-[30px] p-10 backdrop-blur-xl
              hover:border-cyan-400 hover:-translate-y-3
              transition duration-500"
            >

              <h3 className="text-3xl font-black text-cyan-400 mb-4">
                Daily
              </h3>

              <p className="text-2xl font-semibold mb-3">
                Learning Mindset
              </p>

              <p className="text-gray-400 leading-7">
                Consistently exploring new technologies,
                frameworks, and AI powered systems.
              </p>

            </div>

          </div>

        </motion.div>

      </div>

    </div>

  )
}

export default SkillsPage