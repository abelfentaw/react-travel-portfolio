import React from "react";
import {IoLocationSharp} from "react-icons/io5"

const PlacesCard = ({ img, title, type, price, description, location, handleOrderPopup }) => {
  return (
    <div
      className="shadow-lg
    transition-all duration-700 
    hover:shadow-xl 
    cursor-pointer"
    onClick={handleOrderPopup}
    >
      <div className="overflow-hidden">
        <img
          src={img}
          alt="No Image"
          className="mx-auto h-110 w-full 
            object-cover transition duration-700 
            hover:skew-x-2 hover:scale-110 "
        />
      </div>
      <div className="space-y-2">
        <h1 className="text-xl line-clamp-1 font-bold">{title}</h1>
        <div className="flex items-center gap-2 opacity-70">
           <IoLocationSharp/>
            <span>{location}</span>
        </div>
        <p className="line-clamp-2">{description}</p>
        <div
          className="flex items-center justify-between
            border-t-2  mt-3!"
        >
          <div className="opacity-70">
            <p>{type}</p>
          </div>
          <div>
            <p className="text-2xl font-bold">${price}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlacesCard;
