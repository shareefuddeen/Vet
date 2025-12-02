// src/Component/Footer.jsx
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa'; // Social media icons

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

 

  const navigation = [
    { title: "Quick Links", links: ["Home", "About Us", "Services", "Our Team", "FAQ"] },
    { title: "Support", links: ["Contact Us", "Book Appointment", "Privacy Policy", "Terms of Service", "Pet Portal Login"] },
  ];

  const socialLinks = [
    { icon: <FaFacebook />, href: "#" },
    { icon: <FaTwitter />, href: "#" },
    { icon: <FaInstagram />, href: "#" },
    { icon: <FaLinkedin />, href: "#" },
  ];

  return (
    <footer 
      ref={footerRef} 
      className="bg-green-800 text-white w-full px-4 sm:px-10 lg:px-24 pt-16 pb-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 pb-12 border-b border-white">
          
          {/* 1. Clinic Identity & Contact */}
          <div className="col-span-2 md:col-span-2 lg:col-span-2 space-y-4">
            <h3 className="text-2xl font-bold text-white">
              [Your Vet Clinic Name]
            </h3>
            <p className="text-white text-sm leading-relaxed max-w-sm">
              Dedicated to providing compassionate and high-quality care for your beloved pets.
            </p>
            <div className="space-y-1 pt-2">
              <p className="flex items-center space-x-2 text-sm">
                <span className="text-green-400 font-semibold">Address:</span> 123 Pet Lane, City, State, ZIP
              </p>
              <p className="flex items-center space-x-2 text-sm">
                <span className="text-green-400 font-semibold">Phone:</span> (123) 456-7890
              </p>
            </div>
            {/* Social Media */}
            <div className="flex space-x-4 pt-4">
              {socialLinks.map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white hover:text-green-400 transition-colors duration-200 text-xl"
                  aria-label={`Follow us on ${social.icon.type.displayName}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* 2. Navigation Columns */}
          {navigation.map((section, i) => (
            <div key={i} className="space-y-4">
              <h4 className="text-lg font-semibold text-white border-b-2 border-green-500 pb-1 inline-block">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link, j) => (
                  <li key={j}>
                    <a 
                      href={`/${link.toLowerCase().replace(/\s/g, '-')}`} // Simple placeholder link generation
                      className="text-white text-sm hover:text-green-400 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          
          {/* 3. Placeholder for Newsletter or Logo */}
          <div className="hidden lg:block space-y-4">
            <h4 className="text-lg font-semibold text-white border-b-2 border-green-500 pb-1 inline-block">
                Newsletter
            </h4>
            <p className="text-white text-sm">
                Stay updated with our latest news and pet care tips.
            </p>
            <input 
                type="email" 
                placeholder="Your email" 
                className="w-full p-2 bg-white border border-white rounded-md text-white placeholder-white focus:ring-green-500 focus:border-green-500" 
            />
            <button className="w-full py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition-colors duration-200 text-sm">
                Subscribe
            </button>
          </div>
        </div>

        {/* Bottom Bar / Copyright */}
        <div className="mt-6 text-center text-white text-sm">
          <p>
            &copy; {new Date().getFullYear()} [Your Vet Clinic Name]. All Rights Reserved.
          </p>
          <p className="mt-1">
            Built with ❤️ using React and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;