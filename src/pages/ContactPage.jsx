import { motion } from "framer-motion"

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa"

function ContactPage() {
  return (

    <div className="min-h-screen text-white px-6 py-32">

      <div className="max-w-6xl mx-auto">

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
            Let’s Connect
          </h1>

          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-9">

            Whether it’s tech, collaboration, projects,
            or simply a good conversation — feel free to reach out.

          </p>

        </motion.div>

        {/* CONTACT GRID */}

        <div className="grid md:grid-cols-2 gap-10 mb-20">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}

            className="bg-white/5 border border-white/10
            rounded-[40px] p-10 backdrop-blur-xl"
          >

            <h2 className="text-4xl font-bold mb-10">
              Contact Information
            </h2>

            <div className="space-y-8">

              {/* EMAIL */}

              <div className="flex items-center gap-5">

                <div
                  className="w-16 h-16 rounded-2xl
                  bg-cyan-400/10 border border-cyan-400/20
                  flex items-center justify-center text-cyan-400 text-2xl"
                >
                  <FaEnvelope />
                </div>

                <div>

                  <h3 className="text-xl font-semibold mb-1">
                    Email
                  </h3>

                  <p className="text-gray-400">
                    kratish2306@gmail.com
                  </p>

                </div>

              </div>

              {/* PHONE */}

              <div className="flex items-center gap-5">

                <div
                  className="w-16 h-16 rounded-2xl
                  bg-cyan-400/10 border border-cyan-400/20
                  flex items-center justify-center text-cyan-400 text-2xl"
                >
                  <FaPhoneAlt />
                </div>

                <div>

                  <h3 className="text-xl font-semibold mb-1">
                    Phone
                  </h3>

                  <p className="text-gray-400">
                    +91 9835074026
                  </p>

                </div>

              </div>

              {/* LOCATION */}

              <div className="flex items-center gap-5">

                <div
                  className="w-16 h-16 rounded-2xl
                  bg-cyan-400/10 border border-cyan-400/20
                  flex items-center justify-center text-cyan-400 text-2xl"
                >
                  <FaMapMarkerAlt />
                </div>

                <div>

                  <h3 className="text-xl font-semibold mb-1">
                    Location
                  </h3>

                  <p className="text-gray-400">
                    Bangalore, India
                  </p>

                </div>

              </div>

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}

            className="bg-white/5 border border-white/10
            rounded-[40px] p-10 backdrop-blur-xl"
          >

            <h2 className="text-4xl font-bold mb-10">
              Social Links
            </h2>

            <div className="space-y-6">

              {/* GITHUB */}

              <a
                href="https://github.com/yourgithub"
                target="_blank"
                rel="noopener noreferrer"

                className="flex items-center justify-between
                bg-white/5 border border-white/10
                rounded-2xl px-6 py-5
                hover:border-cyan-400 hover:-translate-y-2
                transition duration-300"
              >

                <div className="flex items-center gap-4">

                  <div className="text-3xl text-cyan-400">
                    <FaGithub />
                  </div>

                  <div>

                    <h3 className="text-xl font-semibold">
                      GitHub
                    </h3>

                    <p className="text-gray-400">
                      github.com/yourgithub
                    </p>

                  </div>

                </div>

              </a>

              {/* LINKEDIN */}

              <a
                href="https://linkedin.com/in/yourprofile"
                target="_blank"
                rel="noopener noreferrer"

                className="flex items-center justify-between
                bg-white/5 border border-white/10
                rounded-2xl px-6 py-5
                hover:border-cyan-400 hover:-translate-y-2
                transition duration-300"
              >

                <div className="flex items-center gap-4">

                  <div className="text-3xl text-cyan-400">
                    <FaLinkedin />
                  </div>

                  <div>

                    <h3 className="text-xl font-semibold">
                      LinkedIn
                    </h3>

                    <p className="text-gray-400">
                      linkedin.com/in/yourprofile
                    </p>

                  </div>

                </div>

              </a>

            </div>

            {/* SMALL TEXT */}

            <div
              className="mt-12 bg-gradient-to-r
              from-cyan-400/10 to-purple-500/10
              border border-cyan-400/10
              rounded-3xl p-6"
            >

              <p className="text-gray-300 leading-8">

                Always open to learning opportunities,
                collaborations, innovative ideas,
                and meaningful tech conversations.

              </p>

            </div>

          </motion.div>

        </div>

      </div>

    </div>

  )
}

export default ContactPage