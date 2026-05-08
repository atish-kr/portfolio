import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa"

function Contact() {
  return (

    <section
      id="contact"
      className="py-24 px-6 text-white"
    >

      <div className="max-w-6xl mx-auto">

        {/* HEADING */}

        <div className="text-center mb-16">

          <h2
            className="text-5xl md:text-6xl font-black mb-6
            bg-gradient-to-r from-cyan-400 to-purple-500
            bg-clip-text text-transparent"
          >
            Let’s Connect
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-8">

            Open to collaborations, exciting projects,
            internships, and meaningful tech conversations.

          </p>

        </div>

        {/* CONTACT CARDS */}

        <div className="grid md:grid-cols-3 gap-8">

          {/* EMAIL */}

          <div
            className="bg-white/5 border border-white/10
            rounded-[30px] p-10 text-center
            backdrop-blur-xl hover:border-cyan-400
            hover:-translate-y-3 transition duration-500"
          >

            <div className="text-5xl text-cyan-400 mb-6 flex justify-center">
              <FaEnvelope />
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Email
            </h3>

            <p className="text-gray-400">
              kratish2306@gmail.com
            </p>

          </div>

          {/* GITHUB */}

          <a
            href="https://github.com/yourgithub"
            target="_blank"
            rel="noopener noreferrer"

            className="bg-white/5 border border-white/10
            rounded-[30px] p-10 text-center
            backdrop-blur-xl hover:border-cyan-400
            hover:-translate-y-3 transition duration-500 block"
          >

            <div className="text-5xl text-cyan-400 mb-6 flex justify-center">
              <FaGithub />
            </div>

            <h3 className="text-2xl font-bold mb-4">
              GitHub
            </h3>

            <p className="text-gray-400">
              github.com/yourgithub
            </p>

          </a>

          {/* LINKEDIN */}

          <a
            href="https://linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"

            className="bg-white/5 border border-white/10
            rounded-[30px] p-10 text-center
            backdrop-blur-xl hover:border-cyan-400
            hover:-translate-y-3 transition duration-500 block"
          >

            <div className="text-5xl text-cyan-400 mb-6 flex justify-center">
              <FaLinkedin />
            </div>

            <h3 className="text-2xl font-bold mb-4">
              LinkedIn
            </h3>

            <p className="text-gray-400">
              linkedin.com/in/yourprofile
            </p>

          </a>

        </div>

      </div>

    </section>

  )
}

export default Contact