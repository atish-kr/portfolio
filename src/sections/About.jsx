import { motion } from "framer-motion"
import { Link } from "react-router-dom"

function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 text-white"
    >

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >

        <h2
          className="text-5xl md:text-6xl font-black mb-16 text-center
          bg-gradient-to-r from-cyan-400 to-purple-500
          bg-clip-text text-transparent"
        >
          About Me
        </h2>

        <div
          className="bg-white/5 border border-white/10 rounded-[40px]
          p-10 md:p-16 backdrop-blur-xl
          hover:border-cyan-400 transition duration-500"
        >

          <p className="text-gray-300 text-xl leading-10">

            Hi, I’m Atish — a Computer Science student passionate about
            Competitive Programming, DSA, AI, and modern web development.

            <br /><br />

            I enjoy solving problems, learning new technologies,
            and building impactful digital solutions.

          </p>

          <Link
            to="/about"
            className="inline-block mt-8 text-cyan-400 font-semibold
            hover:text-purple-400 transition duration-300"
          >
            Read More →
          </Link>

        </div>

      </motion.div>

    </section>
  )
}

export default About