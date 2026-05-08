import { motion } from "framer-motion"
import { TypeAnimation } from "react-type-animation"

import profile from "../assets/images/profile.jpeg"

function Hero() {
  return (

    <section
      id="home"
      className="min-h-screen flex items-center
      px-6 pt-32 text-white"
    >

      <div
        className="max-w-7xl mx-auto
        grid md:grid-cols-2 gap-20 items-center"
      >

        {/* LEFT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <h2 className="text-cyan-400 text-2xl font-semibold mb-6">
            Hello, I’m
          </h2>

          <h1
            className="text-6xl md:text-8xl font-black leading-tight mb-8
            bg-gradient-to-r from-cyan-400 to-purple-500
            bg-clip-text text-transparent"
          >
            Atish Kumar
          </h1>

          {/* TYPING TEXT */}

          <div className="text-2xl md:text-3xl text-gray-300 mb-8 leading-relaxed">

            <TypeAnimation
              sequence={[
                "AI Enthusiast • Competitive Programmer • Web Dev Learner",
              ]}
              speed={70}
              cursor={true}
            />

          </div>

          {/* ABOUT TEXT */}

          <p className="text-gray-400 text-lg leading-9 mb-12 max-w-2xl">

            Passionate about solving problems, building modern web applications,
            exploring AI powered systems, and continuously improving
            through development and Competitive Programming.

          </p>

          {/* BUTTONS */}

          <div className="flex gap-6 flex-wrap">

            {/* RESUME */}

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"

              className="bg-gradient-to-r from-cyan-400 to-purple-500
              px-8 py-4 rounded-2xl text-black font-semibold
              hover:scale-105 transition duration-300"
            >
              Resume
            </a>

            {/* GITHUB */}

            <a
              href="https://github.com/yourgithub"
              target="_blank"
              rel="noopener noreferrer"

              className="border border-cyan-400 px-8 py-4 rounded-2xl
              text-cyan-400 font-semibold
              hover:bg-cyan-400 hover:text-black
              transition duration-300"
            >
              GitHub
            </a>

          </div>

        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}

          className="flex justify-center"
        >

          <div
            className="relative w-[340px] h-[340px]
            md:w-[450px] md:h-[450px]"
          >

            {/* GLOW */}

            <div
              className="absolute inset-0 rounded-full
              bg-gradient-to-r from-cyan-400 to-purple-500
              blur-3xl opacity-30 animate-pulse"
            />

            {/* IMAGE */}

            <div
              className="relative w-full h-full rounded-full
              overflow-hidden border-4 border-cyan-400/40
              shadow-[0_0_60px_rgba(34,211,238,0.3)]"
            >

              <img
                src={profile}
                alt="Atish Kumar"

                className="w-full h-full
                object-cover object-[center_20%]"
              />

            </div>

          </div>

        </motion.div>

      </div>

    </section>

  )
}

export default Hero