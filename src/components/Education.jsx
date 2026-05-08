import { motion } from "framer-motion"

const educationData = [
  {
    year: "2024 - Present",
    title: "B.Tech in Information Science and Engineering",
    place: "Dayananda Sagar College of Engineering",
    description:
      "Focused on DSA, Competitive Programming, AI, and modern web development.",
  },

  {
    year: "2020 - 2022",
    title: "Higher Secondary Education",
    place: "DAV Public School",
    description:
      "Built strong foundations in Mathematics and Computer Science.",
  },

  {
    year: "2010 - 2020",
    title: "Secondary Education",
    place: "Sri Krishna Public School",
    description:
      "Developed interest in technology and problem solving.",
  },
]

function Education() {
  return (

    <section
      id="education"
      className="py-20 px-6 text-white"
    >

      <div className="max-w-5xl mx-auto">

        {/* HEADING */}

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}

          className="text-5xl md:text-6xl font-black text-center mb-24
          bg-gradient-to-r from-cyan-400 to-purple-500
          bg-clip-text text-transparent"
        >
          Academic Journey
        </motion.h2>

        {/* TIMELINE */}

        <div className="relative border-l border-cyan-400/30">

          {educationData.map((item, index) => (

            <motion.div
              key={index}

              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}

              transition={{
                duration: 0.6,
                delay: index * 0.2
              }}

              viewport={{ once: true }}

              className="mb-10 ml-10 relative"
            >

              {/* DOT */}

              <div
                className="absolute -left-[52px] top-2
                w-6 h-6 rounded-full
                bg-gradient-to-r from-cyan-400 to-purple-500"
              />

              {/* CARD */}

              <div
                className="bg-white/5 border border-white/10
                rounded-[30px] p-8 backdrop-blur-xl
                hover:border-cyan-400 hover:-translate-y-2
                transition duration-500"
              >

                <span className="text-cyan-400 font-semibold text-lg">
                  {item.year}
                </span>

                <h3 className="text-3xl font-bold mt-3 mb-2">
                  {item.title}
                </h3>

                <h4 className="text-gray-400 text-lg mb-5">
                  {item.place}
                </h4>

                <p className="text-gray-400 leading-8">
                  {item.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>

  )
}

export default Education