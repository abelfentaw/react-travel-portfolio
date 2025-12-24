import React from "react";
import { IoCloseOutline } from "react-icons/io5";

const Popup = ({ orderPopup, setOrderPopup }) => {
  return (
    <>
      {orderPopup && (
        <div
          className=" w-screen h-screen fixed top-0 left-0
        bg-black/50 z-50 backdrop-blur-sm"
        >
          <div
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
bg-white p-6 rounded-md max-w-md w-full"
          >
            {/* header */}
            <div className="flex items-center justify-between">
              <div className="p-2">
                <h1 className="text-lg font-semibold">Book Your Trip</h1>
              </div>
              <div>
                <IoCloseOutline
                  className="text-2xl cursor-pointer"
                  onClick={() => setOrderPopup(false)}
                />
              </div>
            </div>
            {/* body */}
            <div className="mt-4">
              <input
                type="text"
                placeholder="Name"
                className="w-full rounded-full border border-gray-30 px-2 py-1 mb-4"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full rounded-full border border-gray-300 px-2 py-1 mb-4"
              />
              <input
                type="text"
                placeholder="Address"
                className="w-full rounded-full border border-gray-300 px-2 py-1 mb-4"
              />
              <div className="flex items-center justify-center">
                <button
                  className="bg-linear-to-r from-cyan-400 to-blue-400
                hover:scale-105 duration-300 text-white py-1 px-4 rounded-full"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Popup;
