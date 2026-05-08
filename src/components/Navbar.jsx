import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

function Navbar() {

  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {

    const handleScroll = () => {

      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }

    }

    window.addEventListener("scroll", handleScroll)

    return () => window.removeEventListener("scroll", handleScroll)

  }, [])

  return (

    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500

      ${scrolled
        ? "bg-black/70 backdrop-blur-xl border-b border-white/10 py-4"
        : "bg-transparent py-6"
      }`}
    >

      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

        {/* LOGO */}

        <Link
          to="/"
          className="text-3xl font-black
          bg-gradient-to-r from-cyan-400 to-purple-500
          bg-clip-text text-transparent"
        >
          ATISH.
        </Link>

        {/* NAV LINKS */}

        <ul className="hidden md:flex gap-10 text-gray-300 font-medium">

          <li>
            <Link
              to="/"
              className="hover:text-cyan-400 transition duration-300"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/about"
              className="hover:text-cyan-400 transition duration-300"
            >
              About
            </Link>
          </li>

          <li>
            <Link
              to="/skills"
              className="hover:text-cyan-400 transition duration-300"
            >
              Skills
            </Link>
          </li>

          <li>
            <Link
              to="/projects"
              className="hover:text-cyan-400 transition duration-300"
            >
              Projects
            </Link>
          </li>

          <li>
            <Link
              to="/contact"
              className="hover:text-cyan-400 transition duration-300"
            >
              Contact
            </Link>
          </li>

        </ul>

      </div>

    </nav>

  )
}

export default Navbar