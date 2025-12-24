import React, { useEffect,useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from 'gsap/SplitText'


const Intro = () => {
  const TextRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger,SplitText);

    document.fonts.ready.then(()=>{
       const AnimText = new SplitText(TextRef.current, {
        type: "lines",
        linesClass: "line++",
        mask:"lines"
      });

      gsap.from(AnimText.lines, {
        y: 62,
        ease: "power1.out",
        opacity: 0,
        scrollTrigger: {
          trigger: AnimText.lines,
          start: "top 80%",
          end: "top center",
          scrub: 2,
        },
      });
    })
  }, []);

  return (
    <section id="Why" className="min-h-screen overflow-x-hidden w-full Intro mt-[12em] flex justify-center items-center p-2 lg:p-40">
      <div className="w-full h-full absolute bg-black/30"></div>
      <h1 ref={TextRef} className="text max-w-[60ch] z-40 text-white text-3xl font-bold lg:text-5xl tracking-tight leading-9">
        Dr. vet. veterinary consult, we believe every pet deserves a happy,
        healthy life. From routine check-ups and vaccinations to advanced
        medical care, our experienced team is here to support your pet at every
        stage of life.
      </h1>
    </section>
  );
};

export default Intro;
