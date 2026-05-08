import { motion } from "framer-motion"

function AboutPage() {
  return (

    <div className="min-h-screen text-white px-6 py-32">

      <div className="max-w-6xl mx-auto">

        {/* HEADING */}

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}

          className="text-6xl md:text-7xl font-black mb-16
          bg-gradient-to-r from-cyan-400 to-purple-500
          bg-clip-text text-transparent text-center"
        >
          About Me
        </motion.h1>

        {/* ABOUT CARD */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}

          className="bg-white/5 border border-white/10
          rounded-[40px] p-10 md:p-16 backdrop-blur-xl
          hover:border-cyan-400 transition duration-500 mb-16"
        >

          <p className="text-gray-300 text-xl leading-10">

            Hi, I’m Atish — a passionate Computer Science student
            deeply interested in Competitive Programming, DSA,
            Artificial Intelligence, and modern web development.

            <br /><br />

            I enjoy solving challenging problems, learning modern
            technologies, and building impactful digital solutions.
            Currently, I’m focused on improving my development skills,
            strengthening problem-solving abilities, and exploring
            AI powered systems.

            <br /><br />

            My long-term goal is to become a highly skilled software
            engineer and build meaningful products through technology.

          </p>

        </motion.div>

        {/* ACADEMIC JOURNEY */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}

          className="mb-16"
        >

          <h2
            className="text-4xl font-bold mb-10
            bg-gradient-to-r from-cyan-400 to-purple-500
            bg-clip-text text-transparent"
          >
            Academic Journey
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {/* 10TH */}

            <div
              className="bg-white/5 border border-white/10
              rounded-[30px] p-8 backdrop-blur-xl
              hover:border-cyan-400 hover:-translate-y-3
              transition duration-500"
            >

              <h3 className="text-3xl font-black text-cyan-400 mb-4">
                98%
              </h3>

              <h4 className="text-2xl font-semibold mb-3">
                Class 10th
              </h4>

              <p className="text-gray-400 leading-7">
                Built a strong academic foundation with excellent
                performance across all subjects.
              </p>

            </div>

            {/* 12TH */}

            <div
              className="bg-white/5 border border-white/10
              rounded-[30px] p-8 backdrop-blur-xl
              hover:border-cyan-400 hover:-translate-y-3
              transition duration-500"
            >

              <h3 className="text-3xl font-black text-cyan-400 mb-4">
                90%
              </h3>

              <h4 className="text-2xl font-semibold mb-3">
                Class 12th
              </h4>

              <p className="text-gray-400 leading-7">
                Focused on Mathematics and Computer Science while
                developing strong analytical thinking skills.
              </p>

            </div>

            {/* COLLEGE */}

            <div
              className="bg-white/5 border border-white/10
              rounded-[30px] p-8 backdrop-blur-xl
              hover:border-cyan-400 hover:-translate-y-3
              transition duration-500"
            >

              <h3 className="text-3xl font-black text-cyan-400 mb-4">
                9.55 CGPA
              </h3>

              <h4 className="text-2xl font-semibold mb-3">
                B.E. ISE (3rd Sem)
              </h4>

              <p className="text-gray-400 leading-7">
                Pursuing Information Science and Engineering while actively
                learning DSA, development, and AI technologies.
              </p>

            </div>

          </div>

        </motion.div>

        {/* HOBBIES */}

<motion.div
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
>

  <h2
    className="text-4xl font-bold mb-6
    bg-gradient-to-r from-cyan-400 to-purple-500
    bg-clip-text text-transparent"
  >
    Beyond The Keyboard
  </h2>

  <p className="text-gray-400 text-lg mb-10 leading-8">

    When I’m not building projects or solving problems,
    you’ll probably find me travelling, listening to music,
    exploring new places, or going on long bike rides.

  </p>

  <div className="flex flex-wrap gap-5">

    {[
      "Travelling",
      "Music",
      "Bike Enthusiast",
      "Exploring New Technologies",
      "Late Night Coding",
      "Coffee & Chill Drives",
      "Tech Content",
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

      </div>

    </div>

  )
}

export default AboutPage