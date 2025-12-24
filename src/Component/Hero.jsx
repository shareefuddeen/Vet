import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import heroImage from "../Images/Veterinary-amico.png";

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline for hero animation
      const tl = gsap.timeline();

      // Animate heading
      tl.from(".hero-heading", {
        x: -60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      })
      // Animate paragraph
      .from(".hero-para", {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      }, "-=0.6")
      // Animate button
      .to(".hero-btn", {
        scale: 1,
        opacity: 1
        ,
        duration: 0.8,
        ease: "back.out(1.7)",
      }, "-=0.5")
      // Animate image
      .from(".hero-img", {
        x: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      }, "-=1")
      // Animate blob
      .from(".blob", {
        scale: 0,
        opacity: 0,
        duration: 1.2,
        ease: "elastic.out(1, 0.75)",
      }, "-=1.2");

    }, heroRef);

    return () => ctx.revert(); // clean up on unmount
  }, []);

  return (
    <section ref={heroRef} className="relative gap-12 lg:gap-0 min-h-[85vh] flex lg:flex-row flex-col items-center p-10 md:px-20 overflow-x-hidden">
      
      <div className="w-full md:w-1/2 space-y-6 md:pr-10">
        <h1 className="hero-heading text-4xl md:text-6xl font-extrabold text-gray-700 leading-tight">
          Caring for Your Pets,
          <br />
          Because They’re Family
        </h1>

        <p className="hero-para text-lg text-gray-600 max-w-xl">
          Expert veterinary care, compassionate service, and holistic health solutions for your furry, feathered, and scaly friends.
        </p>

       <a className="hero-btn scale-50 opacity-0 relative z-20 inline-block bg-green-700 px-6 py-3 text-white font-semibold rounded-lg hover:bg-green-600 transition shadow"
  href="#"
>
  Learn more
</a>

      </div>

      <div className="md:flex w-full lg:w-1/2 justify-center">
        <img 
          src={heroImage} 
          alt="Veterinary illustration"  
          className="hero-img w-[35em] drop-shadow-xl"
        />
      </div>

      <div className="blob bg-green-200 absolute -right-[18em] -top-[16em] -z-10 rounded-full w-[60em] h-[60em] blur-3xl"></div>
    </section>
  );
};

export default Hero;
