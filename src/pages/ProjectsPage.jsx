import { motion } from "framer-motion"

const projects = [
  {
    title: "Society Management Platform",

    status: "Currently Building",

    description:
      "A full stack platform designed to simplify communication and management inside residential societies.",

    features: [
      "Role based login system",
      "Complaint management",
      "Society notices & announcements",
      "Polls & voting system",
      "Admin dashboard",
    ],

    tech: ["React", "Node.js", "Express", "SQL"],

    learning:
      "Learning authentication, backend APIs, database management, and scalable frontend architecture.",
  },

  {
    title: "DSA Tracker Website",

    status: "Planned Project",

    description:
      "A productivity platform for tracking coding progress, solving streaks, and topic-wise DSA practice.",

    features: [
      "Track solved problems",
      "Daily coding streaks",
      "CodeChef & LeetCode stats",
      "Progress analytics",
      "Topic wise roadmap",
    ],

    tech: ["React", "Tailwind CSS", "Charts"],

    learning:
      "Improving frontend skills, dashboard design, state management, and data visualization.",
  },

  {
    title: "AI Study Assistant",

    status: "Exploring & Learning",

    description:
      "An AI powered study assistant that can summarize notes, generate quizzes, and help students learn faster.",

    features: [
      "AI note summarization",
      "Quiz generation",
      "Smart chatbot",
      "Study assistance",
      "AI powered workflows",
    ],

    tech: ["Python", "OpenAI APIs", "React"],

    learning:
      "Exploring AI integrations, APIs, prompt engineering, and intelligent workflows.",
  },
]

function ProjectsPage() {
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
            Projects & Ideas
          </h1>

          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-9">

            I believe in building meaningful solutions that solve
            real world problems while continuously improving my
            development and problem solving skills.

          </p>

        </motion.div>

        {/* PROJECTS */}

        <div className="space-y-16">

          {projects.map((project, index) => (

            <motion.div
              key={index}

              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}

              transition={{
                duration: 0.8,
                delay: index * 0.1
              }}

              viewport={{ once: true }}

              className="bg-white/5 border border-white/10
              rounded-[40px] p-10 md:p-14 backdrop-blur-xl
              hover:border-cyan-400 hover:-translate-y-2
              transition duration-500"
            >

              {/* TOP */}

              <div
                className="flex flex-col md:flex-row
                md:items-center md:justify-between gap-6 mb-8"
              >

                <div>

                  <h2 className="text-4xl font-black mb-4">
                    {project.title}
                  </h2>

                  <p className="text-gray-400 text-lg leading-8">
                    {project.description}
                  </p>

                </div>

                <div
                  className="bg-cyan-400/10 text-cyan-400
                  border border-cyan-400/20
                  px-6 py-3 rounded-2xl font-semibold
                  h-fit"
                >
                  {project.status}
                </div>

              </div>

              {/* FEATURES */}

              <div className="mb-10">

                <h3 className="text-2xl font-bold mb-5 text-cyan-400">
                  Planned Features
                </h3>

                <div className="grid md:grid-cols-2 gap-4">

                  {project.features.map((feature, i) => (

                    <div
                      key={i}
                      className="bg-white/5 border border-white/10
                      rounded-2xl px-5 py-4 text-gray-300"
                    >
                      • {feature}
                    </div>

                  ))}

                </div>

              </div>

              {/* TECH STACK */}

              <div className="mb-10">

                <h3 className="text-2xl font-bold mb-5 text-cyan-400">
                  Tech Stack
                </h3>

                <div className="flex flex-wrap gap-4">

                  {project.tech.map((item, i) => (

                    <span
                      key={i}
                      className="bg-gradient-to-r from-cyan-400/20
                      to-purple-500/20 border border-cyan-400/20
                      px-5 py-3 rounded-full text-cyan-300"
                    >
                      {item}
                    </span>

                  ))}

                </div>

              </div>

              {/* LEARNING */}

              <div>

                <h3 className="text-2xl font-bold mb-5 text-cyan-400">
                  What I’m Learning
                </h3>

                <p className="text-gray-400 text-lg leading-8">
                  {project.learning}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </div>

  )
}

export default ProjectsPage