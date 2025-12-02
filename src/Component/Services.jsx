import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ShieldCheckIcon,
  ScissorsIcon,
  BellAlertIcon,
  SparklesIcon,

} from "@heroicons/react/24/solid";

import image1 from "../Images/anya-prygunova-OpEAuL0VKbM-unsplash.webp";
import image2 from "../Images/karsten-winegeart-oU6KZTXhuvk-unsplash.webp";


const Services = () => {

useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);

  gsap.to(".left-image",{
    x:-290,
    opacity:1,
    ease:"power1.easeInOut",
    scrollTrigger:{
      trigger:".left-image",
      start:"top 80%",
      end:"top center",
    }
  })

  gsap.to(".right-image",{
    x:290,
    opacity:1,
    ease:"power1.easeInOut",
    scrollTrigger:{
      trigger:".right-image",
      start:"top 80%",
      end:"top center",
    }
  })

  gsap.to(".service",{
    y:-10,
    opacity:1,
    ease:"power1.easeInOut",
    stagger:0.1,
    scrollTrigger:{
      trigger:".service",
      start:"top 80%",
      end:"top center",
    }
  })

 gsap.to(".heading",{
    y:0,
    opacity:1,
    scale:1,
    ease:"power1.easeInOut",
    stagger:0.2,
    scrollTrigger:{
      trigger:".heading",
      start:"top 80%",
      end:"top center",
      markers:true
    }
  })

},[])
  
  return (
    <section
      className="py-28 px-6 lg:px-20 flex flex-col items-center relative overflow-hidden"
    >

      {/* Hero Images */}
      <div className="relative w-full flex justify-center mb-24">
        <img

          src={image2}
          className="w-[16rem] absolute left-image left-[30%] opacity-0 -rotate-12 drop-shadow-lg rounded-xl"
        />
        <img
          
          src={image1}
          className="w-[22rem] relative z-10 drop-shadow-2xl rounded-xl"
        />
        <img
          
          src={image2}
          className="w-[16rem] right-image absolute right-[30%] opacity-0 rotate-12 drop-shadow-lg rounded-xl"
        />
      </div>

      <h2 className="text-5xl scale-50 translate-y-20 opacity-0 heading font-extrabold mb-16 text-gray-800 text-center">
        Professional Veterinary Care
      </h2>

      {/* Services Grid with green background */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-9 max-w-6xl w-full bg-green-300 p-10 rounded-2xl shadow-inner">

        {services.map((service, index) => (
          <div
            key={index}
            
            className="service transalte-y- opacity-0 backdrop-blur-md bg-white/70 p-8 rounded-2xl shadow-xl 
                       border border-white/50 hover:shadow-2xl hover:-translate-y-1 
                       transition-all"
          >
            <service.icon className="w-12 h-12 text-green-700 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {service.title}
            </h3>
            <p className="text-gray-600">{service.desc}</p>
          </div>
        ))}
      </div>

    </section>
  );
};

// Services with Icons
const services = [
  {
    title: "Preventive Care",
    desc: "Routine exams and vaccination programs to keep pets healthy and safe.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Diagnostics & Treatment",
    desc: "Modern diagnostic tools for fast evaluation and tailored treatment.",
    icon: ScissorsIcon,
  },
  {
    title: "Surgery & Dental Care",
    desc: "Safe surgery and professional dental procedures for full wellness.",
    icon: ScissorsIcon,
  },
  {
    title: "Emergency & Urgent Care",
    desc: "Immediate attention and quick response when urgent care is needed.",
    icon: BellAlertIcon,
  },
  {
    title: "Nutrition & Counseling",
    desc: "Customized diet and guidance to help pets thrive at every stage.",
    icon: SparklesIcon,
  },
  {
    title: "Grooming & Wellness",
    desc: "Premium grooming and wellness services for a clean, happy pet.",
    icon:ScissorsIcon,
  },
];

export default Services;
