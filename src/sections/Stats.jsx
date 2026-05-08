import { motion } from "framer-motion"

const stats = [
  {
    number: "400+",
    title: "DSA Problems"
  },

  {
    number: "5+",
    title: "Projects Built"
  },

  {
    number: "3+",
    title: "Technologies"
  },

  {
    number: "2+",
    title: "Years Learning"
  },
]

function Stats() {
  return (
    <section className="py-24 px-6 text-white">

      <div className="max-w-6xl mx-auto">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {stats.map((stat, index) => (

            <motion.div
              key={index}

              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}

              transition={{
                duration: 0.5,
                delay: index * 0.1
              }}

              viewport={{ once: true }}

              className="bg-white/5 border border-white/10
              rounded-[30px] p-10 text-center
              backdrop-blur-xl
              hover:border-cyan-400 hover:-translate-y-3
              transition duration-500"
            >

              <h2
                className="text-5xl md:text-6xl font-black mb-4
                bg-gradient-to-r from-cyan-400 to-purple-500
                bg-clip-text text-transparent"
              >
                {stat.number}
              </h2>

              <p className="text-gray-400 text-lg">
                {stat.title}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Stats