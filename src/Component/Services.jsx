import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ShieldCheckIcon,
  BeakerIcon,
  HeartIcon,
  BellAlertIcon,
  SparklesIcon,
  ScissorsIcon,
} from "@heroicons/react/24/solid";

import image1 from "../Images/anya-prygunova-OpEAuL0VKbM-unsplash.webp";
import image2 from "../Images/karsten-winegeart-oU6KZTXhuvk-unsplash.webp";

const Services = () => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to(".left-image", {
      x: -290,
      opacity: 1,
      ease: "power1.easeInOut",
      scrollTrigger: {
        trigger: ".left-image",
        start: "top 80%",
        end: "top center",
      },
    });

    gsap.to(".right-image", {
      x: 290,
      opacity: 1,
      ease: "power1.easeInOut",
      scrollTrigger: {
        trigger: ".right-image",
        start: "top 80%",
        end: "top center",
      },
    });

    gsap.to(".service", {
      y: -10,
      opacity: 1,
      ease: "power1.easeInOut",
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".service",
        start: "top 80%",
        end: "top center",
      },
    });

    gsap.to(".heading", {
      y: 0,
      opacity: 1,
      scale: 1,
      ease: "power1.easeInOut",
      scrollTrigger: {
        trigger: ".heading",
        start: "top 80%",
        end: "top center",
      },
    });
  }, []);

  return (
    <section
      id="Services"
      className="py-28 px-6 lg:px-20 flex flex-col items-center relative overflow-x-hidden"
    >
      {/* Hero Images */}
      <div className="relative w-full flex justify-center mb-24">
        <img
          src={image2}
          className="w-[16rem] hidden lg:block absolute left-image left-[30%] opacity-0 -rotate-12 drop-shadow-lg rounded-xl"
        />
        <img
          src={image1}
          className="lg:w-[22rem] w-full relative z-10 drop-shadow-2xl rounded-xl"
        />
        <img
          src={image2}
          className="w-[16rem] hidden lg:block right-image absolute z-40 lg:z-10 right-[30%] opacity-0 rotate-12 drop-shadow-lg rounded-xl"
        />
      </div>

      <h2 className="text-5xl scale-50 translate-y-20 opacity-0 heading font-extrabold mb-16 text-gray-800 text-center">
        Professional Veterinary Care
      </h2>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-9 max-w-6xl w-full bg-green-300 p-10 rounded-2xl shadow-inner">
        {services.map((service, index) => (
          <div
            key={index}
            className="service translate-y-10 opacity-0 backdrop-blur-md bg-white/70 p-8 rounded-2xl shadow-xl 
            border border-white/50 hover:shadow-2xl hover:-translate-y-1 transition-all"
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

// Services with UNIQUE icons
const services = [
  {
    title: "Preventive Care",
    desc: "Routine checkups and vaccination programs to keep pets healthy.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Diagnostics & Lab Tests",
    desc: "Advanced diagnostic tools for accurate and quick evaluations.",
    icon: BeakerIcon,
  },
  {
    title: "Surgery & Dental Care",
    desc: "Safe surgery procedures and complete dental check services.",
    icon: ScissorsIcon,
  },
  {
    title: "Emergency & Urgent Care",
    desc: "Immediate attention for pets needing urgent medical care.",
    icon: BellAlertIcon,
  },
  {
    title: "Nutrition Guidance",
    desc: "Customized diet plans and professional nutrition counseling.",
    icon: SparklesIcon,
  },
  {
    title: "Wellness & Heart Care",
    desc: "Full wellness plans and support for long-term pet health.",
    icon: HeartIcon,
  },
];

export default Services;
