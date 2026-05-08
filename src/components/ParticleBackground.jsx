import Particles from "react-tsparticles"
import { loadFull } from "tsparticles"

function ParticleBackground() {

  const particlesInit = async (main) => {
    await loadFull(main)
  }

  return (

    <Particles

      id="tsparticles"

      init={particlesInit}

      options={{

        fullScreen: {
          enable: true,
          zIndex: -1,
        },

        background: {
          color: {
            value: "transparent",
          },
        },

        fpsLimit: 60,

        particles: {

          number: {
            value: 50,
          },

          color: {
            value: "#06b6d4",
          },

          links: {
            enable: true,
            color: "#06b6d4",
            distance: 150,
            opacity: 0.2,
          },

          move: {
            enable: true,
            speed: 1,
          },

          opacity: {
            value: 0.3,
          },

          size: {
            value: 2,
          },

        },

      }}

    />

  )
}

export default ParticleBackground