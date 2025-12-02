import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// Assuming you have some placeholder image for client avatars if you wanted to add them
// import avatar1 from "../Images/avatar1.jpg"; 
// import avatar2 from "../Images/avatar2.jpg"; 

gsap.registerPlugin(ScrollTrigger);

const testimonialsData = [
  {
    quote: "The team at [Clinic Name] saved my dog when I thought all hope was lost. They are compassionate, professional, and truly care about your pets.",
    author: "Sarah K.",
    // avatar: avatar1, // Uncomment and add if you have avatar images
  },
  {
    quote: "I love bringing my cat here for her wellness checks. Everyone is friendly, and they always take the time to explain things.",
    author: "Mark D.",
    // avatar: avatar2, // Uncomment and add if you have avatar images
  },
  {
    quote: "Exceptional care and a truly comforting environment. Our pet's health has never been better since we joined [Clinic Name].",
    author: "Jessica L.",
    // avatar: avatar3, // Example for a third testimonial
  },
];

const Testimonials = () => {

  const sectionRef = useRef(null)
 
useEffect(()=>{
    gsap.to(sectionRef.current,{
    y:0,
    opacity:1,
    ease:"power1.easeInOut",
    stagger:0.2,
    scrollTrigger:{
      trigger:sectionRef.current,
      start:"top 80%",
      end:"top center",
      markers:true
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
      className="w-full px-4 sm:px-10 lg:px-24 py-24  overflow-hidden" // Subtle gradient background
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div  className="text-center scale-50 translate-y-20 opacity-0 heading mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-green-600 mb-3">
            What Our Clients Say
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
            Trusted by Pet Parents
          </h2>
        </div>

        {/* Testimonial Grid */}
        <div ref={sectionRef} className="grid translate-y-20 opacity-0 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, i) => (
            <div
              key={i}
              
              className="bg-white  p-8 rounded-2xl shadow-xl border border-green-100 transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Optional: Quote Icon */}
              <svg className="w-10 h-10 text-green-400 mb-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.25 10c0 .6-.4 1-1 1s-1-.4-1-1 .4-1 1-1 1 .4 1 1zM16.25 10c0 .6-.4 1-1 1s-1-.4-1-1 .4-1 1-1 1 .4 1 1zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2-9c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h2c.6 0 1 .4 1 1v.5c0 .28-.22.5-.5.5h-.5c-.28 0-.5-.22-.5-.5V7h-1v1h1v1c0 .6-.4 1-1 1h-2zm7 0c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h2c.6 0 1 .4 1 1v.5c0 .28-.22.5-.5.5h-.5c-.28 0-.5-.22-.5-.5V7h-1v1h1v1c0 .6-.4 1-1 1h-2z"/>
              </svg>


              <p className="text-lg text-gray-700 italic leading-relaxed mb-8 flex-grow">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center">
                {/* {testimonial.avatar && ( // Uncomment if you use avatars
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full mr-4 object-cover border-2 border-green-200"
                  />
                )} */}
                <div>
                  <p className="font-semibold text-green-700 text-lg">{testimonial.author}</p>
                  {/* Optional: Add a title/location for the author */}
                  {/* <p className="text-sm text-gray-500">Pet Parent</p> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;