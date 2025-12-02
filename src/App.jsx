import React, { useEffect, useRef } from 'react'
import Lenis from '@studio-freight/lenis'
import Navbar from "./Component/Navbar"
import Hero from "./Component/Hero"
import Intro from "./Component/Intro"
import Services from "./Component/Services"
import About from "./Component/About"
import Testimonial from "./Component/Testimonial"
import Contact from "./Component/Contact"
import Footer from "./Component/Footer"

export default function App() {
  const boxRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => {
      if (lenis.destroy) lenis.destroy()
    }
  }, [])

  return (
    <>
       <Navbar />
      <Hero />
      <Intro />
      <Services /> 
      <About />
      <Testimonial />
      <Contact />
      <Footer />
    </>
    )
}
