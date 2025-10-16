import React from "react";

// 🌍 Importing all country flag images
import c1 from "../images/india.png";
import c2 from "../images/UK.png";
import c3 from "../images/usa.png";
import c4 from "../images/Duabi.png";
import c5 from "../images/saudia-arabia.png";
import c6 from "../images/baharain.png";
import c7 from "../images/norway.png";
import c8 from "../images/canada.png";

const Carousels = () => {
  // 🧩 Array of all logos with src & alt text
  const logos = [
    { src: c1, alt: "INDIA" },
    { src: c2, alt: "UNITED KINGDOM" },
    { src: c3, alt: "USA" },
    { src: c4, alt: "DUBAI" },
    { src: c5, alt: "SAUDI ARABIA" },
    { src: c6, alt: "BAHRAIN" },
    { src: c7, alt: "NORWAY" },
    { src: c8, alt: "CANADA" },
  ];

  return (
    <div className="w-full bg-black text-white py-10 px-4 sm:px-6 md:px-10">
      {/* 🌍 Heading moved OUTSIDE the bordered section */}
      <div className="text-center mb-6">
        <h2 className=" lg:text-[60px] mb-10 text-base sm:text-lg md:text-xl font-semibold">
       Global <span className="text-blue-900">Presenece</span>
        </h2>
      </div>

      {/* 💠 Card section with border, shadow & rounded corners */}
      <div className="max-w-7xl mx-auto border border-gray-500 shadow-[0_0_40px_rgba(255,255,255,0.3)] rounded-2xl overflow-hidden">
        {/* 🎞️ Carousel */}
        <div className="overflow-hidden relative">
          {/* Removed gaps → space-x-0 instead of space-x-10 */}
          <div className="flex my-6 animate-marquee space-x-0 w-max">
            {logos.concat(logos).map((logo, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center text-center"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-[120px] w-[200px] sm:h-[130px] sm:w-[220px] md:h-[150px] md:w-[240px] lg:h-[160px] lg:w-[260px] object-contain"
                />
                <p className="mt-1 lg:text-xl text-xs sm:text-sm font-medium text-gray-300 uppercase tracking-wide">
                  {logo.alt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carousels;
