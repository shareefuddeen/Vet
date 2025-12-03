// src/Component/Contact.jsx
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa'; // Icons for quick info

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {

    useEffect(()=>{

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
    }
  })

       gsap.to(".element-left", {
        x: 0,
        opacity: 1,
        duration: 1.1,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".element-left",
          start: "top 90%",
        },
      });
    },[])
  return (
    <section id="Contact"
      className="w-full px-4 sm:px-10 lg:px-24 py-32 overflow-hidden" // Light background
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16 scale-50 translate-y-20 opacity-0 heading">
          <p className="text-sm font-semibold tracking-widest uppercase text-green-600 mb-3">
            Get In Touch
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
            We're Here to Help Your Pet
          </h2>
        </div>

        {/* Content Grid: Contact Info (Left) vs. Contact Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* LEFT: Contact Information Block */}
          <div className="space-y-10 ">
            <h3 className="text-3xl element-left -translate-x-20 opacity-0 font-bold text-gray-800">Quick Contact Details</h3>

            <div className="space-y-6 ">
              {/* Address */}
              <div className="flex element-left -translate-x-20 opacity-0 items-start space-x-4">
                <FaMapMarkerAlt className="text-3xl text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-xl text-gray-700">Location</h4>
                  <p className="text-gray-600">123 Pet Lane, City, State, ZIP</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex element-left -translate-x-20 opacity-0 items-start space-x-4">
                <FaPhone className="text-3xl text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-xl text-gray-700">Call Us</h4>
                  <p className="text-gray-600">(123) 456-7890</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex element-left -translate-x-20 opacity-0 items-start  space-x-4">
                <FaEnvelope className="text-3xl text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-xl text-gray-700">Email</h4>
                  <p className="text-gray-600">contact@[clinicname].com</p>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="pt-6 border-t border-gray-200">
              <div className="flex items-start element-left -translate-x-20 opacity-0 space-x-4">
                <FaClock className="text-3xl text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-xl text-gray-700 mb-3">Opening Hours</h4>
                  <ul className="text-gray-600 space-y-1">
                    <li className="flex justify-between"><span>Monday – Friday:</span> <span className="font-medium">8:00 AM – 6:00 PM</span></li>
                    <li className="flex justify-between"><span>Saturday:</span> <span className="font-medium">9:00 AM – 4:00 PM</span></li>
                    <li className="flex justify-between"><span>Sunday:</span> <span className="text-red-500 font-medium">Closed</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-green-100">
            <h3 className="text-3xl font-bold text-gray-800 mb-8">Send Us a Message</h3>
            
            <form className="space-y-6">
              {/* Name */}
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-4 border border-gray-300 rounded-lg focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors duration-200"
                required
              />

              {/* Email */}
              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-4 border border-gray-300 rounded-lg focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors duration-200"
                required
              />

              {/* Phone */}
              <input
                type="tel"
                placeholder="Phone Number (Optional)"
                className="w-full p-4 border border-gray-300 rounded-lg focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors duration-200"
              />

              {/* Pet's Name & Type */}
              <input
                type="text"
                placeholder="Pet’s Name & Type (e.g., Max, Dog)"
                className="w-full p-4 border border-gray-300 rounded-lg focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors duration-200"
              />

              {/* Message / Inquiry */}
              <textarea
                placeholder="Your Message / Inquiry"
                rows="5"
                className="w-full p-4 border border-gray-300 rounded-lg focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors duration-200"
                required
              ></textarea>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
                <button
                  type="submit"
                  className="w-full sm:w-1/2 px-6 py-4 bg-green-600 text-white font-bold rounded-xl shadow-md hover:bg-green-700 transition-colors duration-200 transform hover:-translate-y-0.5"
                >
                  Send Message
                </button>
                <button
                  type="button"
                  className="w-full sm:w-1/2 px-6 py-4 border border-green-600 text-green-600 font-bold rounded-xl shadow-md hover:bg-green-50 transition-colors duration-200 transform hover:-translate-y-0.5"
                >
                  Book an Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;