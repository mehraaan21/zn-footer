import React from "react";
import logo from "../images/logo-zn.png";
import USA_Flag from "../images/united-states-of-america.png";
import UK_Flag from "../images/united-kingdom.png";
// Using lucide-react for icons (similar to Font Awesome in look/feel)
import {
  MapPin,
  Mail,
  Phone,
  Facebook,
  Twitter,
  Instagram,
  Send,
  ChevronUp,
  Frown,
  Linkedin,
} from "lucide-react";

const Footer = () => {
  // Mock data for the link sections
  const services = [
    "Product Engineering",
    "Bespoke Solution Development",
    "Enterprise Application Development",
    "Digital Marketing",
    "E-Commerce",
    "UI-UX Design",
    "Mobile Design & Development",
    "Professional Services",
  ];

  const information = [
    "Home",
    "About Us",
    "Portfolio",
    "Blog",
    "Career",
    "Contact",
  ];

  // Function to scroll to the top of the page
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Custom classes for the circuit lines in the background
  const circuitStyles = {
    // Top left circuit lines (simulated)
    "--circuit-top-left": {
      content: '""',
      position: "absolute",
      top: "0",
      left: "0",
      width: "100px",
      height: "100px",
      borderLeft: "2px dotted #0088cc40",
      borderTop: "2px dotted #0088cc40",
      zIndex: 0,
    },
    // Bottom left circuit lines (simulated)
    "--circuit-bottom-left": {
      content: '""',
      position: "absolute",
      bottom: "0",
      left: "0",
      width: "150px",
      height: "150px",
      borderLeft: "2px dotted #0088cc40",
      borderBottom: "2px dotted #0088cc40",
      zIndex: 0,
    },
    // Top right circuit lines (simulated)
    "--circuit-top-right": {
      content: '""',
      position: "absolute",
      top: "0",
      right: "0",
      width: "150px",
      height: "150px",
      borderRight: "2px dotted #0088cc40",
      borderTop: "2px dotted #0088cc40",
      zIndex: 0,
    },
  };

  // Helper component for individual list items
  const LinkItem = ({ text }) => (
    <a
      href="#"
      className="block mb-2 text-sm text-gray-400 hover:text-white transition duration-200"
    >
      {text}
    </a>
  );

  // Helper component for social icons
  const SocialIcon = ({ Icon }) => (
    <a
      href="#"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center w-8 h-8 ms-2 rounded-full bg-gray-800 text-white hover:bg-[#0088cc] transition duration-300"
      aria-label={Icon.displayName}
    >
      <Icon size={16} />
    </a>
  );

  // Helper component for Location Blocks
  // 🧩 Helper component for each location block
  const LocationBlock = ({ flag, country, address1, address2 }) => (
    <div className="mb-6">
      {/* 🌍 Country Header with Flag */}
      <div className="flex ml-[20px] items-center text-white font-bold text-sm mb-2">
        {/* 🏁 Showing flag image */}
        <img
          src={flag}
          alt={`${country} flag`}
          className="w-6 h-6 mr-2  object-contain" // Adjusted size & spacing
        />
        {country} {/* Country Name */}
      </div>

      {/* 📍 Address details */}
      <p className="text-sm text-gray-400 leading-relaxed">{address1}</p>
      {address2 && (
        <p className="text-sm text-gray-400 leading-relaxed">{address2}</p>
      )}
    </div>
  );

  

  return (
    <footer
      className="bg-black px-24 text-[#0088cc] py-1  relative overflow-hidden"
      style={{ minHeight: "500px" }}
    >
      {/* Background Circuitry Lines (Simulated using pseudo-elements on the main container) */}
      <div className="absolute inset-0 z-0 opacity-20 hidden lg:block">
        <div
          className="absolute top-0 left-0 w-[200px] h-[200px] border-l-2 border-t-2 border-dashed border-cyan-700/50"
          aria-hidden="true"
        ></div>
        <div
          className="absolute bottom-0 left-0 w-[100px] h-[100px] border-l-2 border-b-2 border-dashed border-cyan-700/50"
          aria-hidden="true"
        ></div>
        <div
          className="absolute top-0 right-0 w-[250px] h-[250px] border-r-2 border-t-2 border-dashed border-cyan-700/50"
          aria-hidden="true"
        ></div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 relative z-10">
        {/* 1. Logo & Contact Info */}
        <div>
          <div className="mb-6">
            <img src={logo} />
          </div>

          <div className="space-y-4 text-gray-400">
            <div className="flex items-start">
              <MapPin
                size={20}
                className="text-[#0088cc] flex-shrink-0 mr-3 mt-1"
              />
              <p className="text-sm">
                Plot No 70 Pocket 1, Jasola Vihar
                <br />
                New Delhi 110025, India
              </p>
            </div>
            <div className="flex items-center">
              <Mail size={20} className="text-[#0088cc] flex-shrink-0 mr-3" />
              <a
                href="mailto:enquiries@znsoftech.com"
                className="text-sm hover:text-white"
              >
                enquiries@znsoftech.com
              </a>
            </div>
            <div className="flex items-center">
              <Phone size={20} className="text-[#0088cc] flex-shrink-0 mr-3" />
              <a href="tel:+919717786450" className="text-sm hover:text-white">
                +91 9717 786 450
              </a>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-3 mt-8">
            <SocialIcon Icon={Facebook} />
            <SocialIcon Icon={Instagram} />
            <SocialIcon Icon={Twitter} />
            <SocialIcon Icon={Linkedin} />
          </div>
        </div>

        {/* 2. Services Links */}
        <div>
          <h4 className="text-xl font-bold mb-4 pb-2">Services</h4>
          {services.map((item) => (
            <LinkItem key={item} text={item} />
          ))}
        </div>

        {/* 3. Information Links */}
        <div>
          <h4 className="text-xl font-bold mb-4  pb-2">Information</h4>
          {information.map((item) => (
            <LinkItem key={item} text={item} />
          ))}
        </div>

        {/* 4. Company Location & Newsletter */}
        <div>
          <h4 className="text-lg font-bold mb-4 pb-2">COMPANY LOCATION</h4>

          {/* United Kingdom Location */}
          <LocationBlock
            flag={UK_Flag}
            country="UNITED KINGDOM"
            address1="The Innovation Centre, Sci-Tech Daresbury, Keckwick Lane, Daresbury, Cheshire, WA4 4FS"
          />

          {/* United States Location */}
          <LocationBlock
            flag={USA_Flag}
            country="UNITED STATES OF AMERICA"
            address1="320, Decker Drive, Suite # 100, Irving Texas 75062"
          />
        </div>
      </div>




          
          {/* NewsLetter */}
        <div className="relative z-50 flex flex-col items-center py-5 justify-center px-4">
        <h4 className="text-2xl text-center font-bold text-[#0088cc] mb-4">
            Newsletter
        </h4>
          
          {/* Input + Button*/}
        <div className="flex w-full max-w-md">
            <input
            type="email"
            placeholder="Enter your email"
            className="p-3 w-full bg-gray-800 border-2 border-gray-700 text-white placeholder-gray-500 text-sm rounded-l-md focus:outline-none focus:border-[#0088cc]"
            />

            <button
            onClick={() => alert("Thank you for subscribing! 🚀")}
            className="bg-[#0088cc] text-white px-5 py-3 rounded-r-md hover:bg-[#00aaff] transition-all duration-300 flex items-center justify-center gap-2 font-semibold hover:shadow-[0_0_5px_#0088cc] active:scale-95"
            >
            <Send size={18} className="text-white" />
            <span className="hidden sm:inline">Subscribe</span>
            </button>
        </div>
        </div>







      {/*Sub-Footer */}

      <div className="bg-black text-white py-4 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Thin Separator Line */}
          <hr className="border-t border-gray-700 mb-4" />

          <div className="flex justify-center py-4 items-center">
            {/* Copyright Text */}
            <p className="text-sm text-gray-400">
              © 2023 Copyright by ZNSofttech Pvt. Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

// Example App wrapper to make the component runnable
export const App = () => (
  <div className="min-h-screen bg-white">
    {/* Placeholder content to show the footer at the bottom */}
    <div className="h-[50vh] flex items-center justify-center text-gray-800">
      <h1 className="text-3xl font-bold">Main Content Above</h1>
    </div>
    <Footer />
  </div>
);
