import React from "react";
import PlacesCard from "./PlacesCard";
import lal from "../../assets/lal.jpg";
import Gonder from "../../assets/gonder.jpg";
import axum from "../../assets/axum.jpg";
import sof from "../../assets/sof.jpg";
import tsadkane from "../../assets/tsadkane.jpg";
import tana from "../../assets/tana.jpg";
import tana1 from "../../assets/tana1.jpg";
import jegol from "../../assets/jegol.jpg";

const visitCard = [
  {
    img: lal,
    title: "Lalibela",
    location: "Ethiopia,Lalibela",
    description: "regional Place  this place is very amazing and attractive for visitors and i want to write more description for this image and palce",
    price: 800,
    type: "regional",
  },
  {
    img: sof,
    title: "Sof Oumer",
    location: "Bale Robe",
    description: "regional Place  this place is very amazing and attractive for visitors and i want to write more description for this image and palce",
    price: 900,
    type: "historical",
  },
  {
    img: jegol,
    title: "Jegol",
    location: "Harer",
    description: "historical Pla  this place is very amazing and attractive for visitors and i want to write more description for this image and palcece",
    price: 600,
    type: "historical",
  },
  {
    img: Gonder,
    title: "Gonder fasiledas",
    location: "Gonder",
    description: "regional Place  this place is very amazing and attractive for visitors and i want to write more description for this image and palce",
    price: 400,
    type: "regional",
  },
  {
    img: tana1,
    title: "Tana",
    location: "BahirDar",
    description: "for refresha a  this place is very amazing and attractive for visitors and i want to write more description for this image and palcend Place",
    price: 700,
    type: "Entertainment",
  },
  {
    img: tana,
    title: "Abay",
    location: "BahirDar",
    description: "for refresha a  this place is very amazing and attractive for visitors and i want to write more description for this image and palcend Place",
    price: 750,
    type: "Entertainment",
  },
  {
    img: axum,
    title: "Axum",
    location: "Ethiopia,Lalibela",
    description: "historical Place  this place is very amazing and attractive for visitors and i want to write more description for this image and palcece",
    price: 1000,
    type: "historical",
  },
  {
    img: tsadkane,
    title: "Tsadkane",
    location: "Debre Birhan",
    description: "regional Place this place is very amazing and attractive for visitors and i want to write more description for this image and palce",
    price: 500,
    type: "regional",
  },
];
const Places = ({handleOrderPopup}) => {
  return (
    <div className="bg-gray-100 py-10">
      <div className="p-1">
        <h1 className="my-8 mx-8 border-cyan-400/50 py-2 pl-2 border-l-8 text-2xl font-bold">
          Best Places To Visit
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {visitCard.map((items, index) => (
            <PlacesCard 
            handleOrderPopup={handleOrderPopup}
            key={index} {...items} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Places;
