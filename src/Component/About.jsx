import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import image1 from "../Images/Veterinary.gif"; 
import { FaHeartbeat, FaMicroscope, FaStethoscope, FaPaw } from 'react-icons/fa'; // Importing modern icons

const featureIcons = [
  <FaStethoscope className="text-3xl text-green-600" />,
  <FaMicroscope className="text-3xl text-green-600" />,
  <FaHeartbeat className="text-3xl text-green-600" />,
  <FaPaw className="text-3xl text-green-600" />,
];

const featureDescriptions = [
  "Experienced Veterinary Team",
  "State-of-the-Art Equipment",
  "Personalized Care Plans",
  "Stress-Free Pet Environment",
];

const About = () => {
  gsap.registerPlugin(ScrollTrigger)

  useEffect(()=>{

    gsap.to(".image",{
      x:0,
      opacity:1,
      ease:"power1.easeInOut",
      stagger:0.1,
      scrollTrigger:{
        trigger:".image",
        start:"top 80%",
      }
    })

    gsap.to(".elements",{
      x:0,
      opacity:1,
      ease:"power1.easeInOut",
      stagger:0.1,
      scrollTrigger:{
        trigger:".elements",
        start:"top center",
      }
    })

     gsap.to(".element",{
      x:0,
      opacity:1,
      ease:"power1.easeInOut",
      stagger:0.1,
      scrollTrigger:{
        trigger:".element",
        start:"top 80%",
      }
    })

  },[])

  return (
    <section id="About" className="min-h-screen w-full px-4 sm:px-10 lg:px-24 py-32 bg-gray-50 flex flex-col lg:flex-row items-center gap-12 lg:gap-20 overflow-x-hidden">
      
      <div className="w-full lg:w-1/2 order-2 lg:order-1">
        <img
          src={image1}
          alt="A veterinary professional interacting with a pet, symbolizing care."
          className="w-full -translate-x-40 opacity-0 image h-96 md:h-[36rem] object-cover rounded-3xl shadow-2xl shadow-green-200/50 transform hover:scale-[1.01] transition-all duration-500"
          loading="lazy"
        />
      </div>
      <div className="w-full lg:w-1/2 space-y-10 order-1 lg:order-2">
        
        <div>
          <p className="text-sm elements translate-x-40 opacity-0 font-semibold tracking-widest uppercase text-green-600 mb-2">
            Our Story & Commitment
          </p>
          <h2 className="text-5xl font-extrabold elements translate-x-40 opacity-0 text-gray-900 leading-tight">
            Caring for Pets with Unwavering Dedication.
          </h2>
        </div>

        <div className="space-y-6">
          <p className="text-lg elements translate-x-40 opacity-0 text-gray-700 leading-relaxed border-l-4 border-green-500 pl-4 italic">
            At <span className="font-bold text-green-600">Dr. vet. veterinary consult</span>, we treat every pet like family. 
            Our team delivers exceptional medical care with warmth, patience, and a genuine love for animals.
          </p>
          <div className="flex justify-between gap-6 pt-4 border-t border-gray-200">
             <div className="space-y-2">
                <h3 className="elements translate-x-40 opacity-0 text-xl font-bold text-green-600">Our Mission</h3>
                <p className="elements translate-x-40 opacity-0 text-gray-600">
                    To provide compassionate, high-quality veterinary care that strengthens the bond between pets and their families.
                </p>
             </div>
             <div className="space-y-2">
                <h3 className="elements translate-x-40 opacity-0 text-xl font-bold text-green-600">Our Vision</h3>
                <p className="elements translate-x-40 opacity-0 text-gray-600">
                    A world where every pet enjoys a long, healthy, and joyful life.
                </p>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-gray-200">
          {featureDescriptions.map((item, i) => (
            <div
              key={i}
              className="bg-white element translate-x-40 opacity-0 shadow-md rounded-xl p-6 flex items-start space-x-4 border border-green-100/50 hover:bg-green-50 hover:border-green-200 transform hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex-shrink-0 pt-1 ">
                 {featureIcons[i % featureIcons.length]}
              </div>
              <div className="flex-grow">
                 <p className="text-lg font-semibold text-gray-800">{item}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default About;