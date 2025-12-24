import React, { useState, useEffect } from "react";
import "aos/dist/aos.css";
import Aos from "aos";

const Hero = () => {
  const [priceValue, setPriceValue] = useState(800);

   useEffect(() => {
    Aos.init({
      duration: 1000,   // animation time
      easing: "ease-out-cubic",
      once: true,       // animate only once
    });
  }, []);

  return (
    <div className="bg-black/20 h-full">
      <div className="relative h-full flex justify-center items-center p-4 bg-cyan-300/10">
        <div className="grid grid-cols-1 gap-4">
          {/* text content section */}
          <div
          className="text-white">
            <p
          data-aos="fade-up" data-aos-delay="100"
            >Our Package</p>
            <p 
          data-aos="fade-up" data-aos-delay="300"
            
            className="font-bold">
              Search Your Destination
            </p>
          </div>
          {/* form section */}
          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="space-y-4 bg-white rounded-md p-4 relative"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 py-3">
              <div>
                <label htmlFor="destination">Search Your Destination</label>
                <input
                  type="text"
                  name="destination"
                  id="destination"
                  placeholder="Lalibela"
                  className="w-full bg-gray-100 my-2 in-range:accent-cyan-200
                     focus:outline-cyan-300
                      accent-cyan-200 
                      rounded-2xl p-2"
                />
              </div>
              <div>
                <label htmlFor="destination">Date</label>
                <input
                  type="date"
                  name="destination"
                  id="destination"
                  placeholder="dubai"
                  className="w-full placeholder-slate-400!
                   my-2
                    in-range:accent-cyan-200
                     focus:outline-cyan-300
                      rounded-2xl p-2"
                />
              </div>
              <div>
                <label htmlFor="destination" className="opacity-70 block">
                  <div className="w-full flex justify-between items-center py-1 ">
                    <p>Max Price</p>
                    <p className="font-bold text-xl">${priceValue}</p>
                  </div>
                </label>
                <div className="bg-gray-100 rounded-full p-2 flex items-center justify-center">
                  <input
                    type="range"
                    name="destination"
                    id="destination"
                    placeholder="dubai"
                    min="150"
                    max="1000"
                    value={priceValue}
                    step="10"
                    onChange={(e) => {
                      setPriceValue(e.target.value);
                    }}
                    className="appearance-none w-full bg-linear-to-r from-cyan-300 to-gray-600 h-2 rounded-full my-2"
                  />
                </div>
              </div>
            </div>
            <div>
              {/* button section */}
              <button
                className="bg-linear-to-r from-cyan-300 to-blue-600
        rounded-full w-50 py-2 text-white hover:scale-105
         px-4 duration-200 absolute -bottom-5 left-1/2 -translate-x-1/2"
              >
                Search Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
