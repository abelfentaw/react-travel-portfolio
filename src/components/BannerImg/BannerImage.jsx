import React from "react";
import ethio from "../../assets/ethio.jpg";
import { MdFlight, MdOutlineLocalHotel } from "react-icons/md";
import { IoFastFoodSharp, IoWifi } from "react-icons/io5";

const BannerImage = () => {
  return (
    <div className="min-h-120 bg-gray-100">
      <div
        className="min-h-120 flex justify-center items-center
        backdrop-blur-xl py-12 sm:py-0"
      >
        <div className="p-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            {/* image Section */}
            <div data>
              <img
                src={ethio}
                alt="Image Not Found"
                data-aos="flip-up"
                className=" max-w-md h-87.5 w-full mx-auto 
                drop-shadow-[5px_5px_12px_rgba(0,0,0,7)] object-cover
                transition-all duration-700"
              />
            </div>
            {/* text Content section */}
            <div>
              <h1 data-aos="fade-up" className="text-3xl font-bold sm:text-4xl">
                Explore all Corners of Ethiopia
              </h1>
              <p
              data-aos='fade-up' 
              className="text-sm text-gray-500 tracking-wide leading-8">
                Timket is an important Ethiopian Orthodox Christian festival
                that celebrates the baptism of Jesus Christ in the River Jordan.
                and the ceremonial blessing of water .{" "}
              </p>
              <div data-aos="zoom-in" className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="flex items-center ">
                    <MdFlight
                      className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full 
                    bg-violet-100 dark:bg-violet-400"
                    />
                    <p>Flight</p>
                  </div>
                  <div className="flex items-center ">
                    <MdOutlineLocalHotel
                      className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full 
                    bg-orange-100 dark:bg-orange-400"
                    />
                    <p>Hotel</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center ">
                    <IoWifi
                      className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full 
                    bg-green-100 dark:bg-green-400"
                    />
                    <p>Wi-Fi</p>
                  </div>
                  <div className="flex items-center ">
                    <IoFastFoodSharp
                      className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full 
                             bg-yellow-100 dark:bg-yellow-400"
                    />
                    <p>Food</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerImage;
