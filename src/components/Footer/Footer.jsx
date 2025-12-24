import React from "react";
// import {FaFacebook, FaLinkedln,FaInsagram,FaLocationArrow,FaMobileAlt} from 'react-icons/fa'
import { Link } from "react-router-dom";
import travel from "../../assets/travel.jpg";
import tana from "../../assets/video/tana.mp4";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobileAlt,
} from "react-icons/fa";

const FooterLinks = [
  {
    title: "Home",
    Link: "/",
  },
  {
    title: "About",
    Link: "/about",
  },
  {
    title: "Best Place",
    Link: "/best-places",
  },
  {
    title: "Blogs",
    Link: "/blogs",
  },
];
const Footer = () => {
  return (
    <div className="py-10 relative overflow-hidden">
      <video
        autoPlay
        loop
        muted
        className="absolute right-0 top-0 h-full overflow-hidden w-full object-cover z-[-1]"
      >
        <source src={tana} type="video/mp4" />
      </video>
      <div className="p-8 ">
        <div
          className="grid md:grid-cols-3 py-5
         bg-white/80 backdrop-blur-sm rounded-t-xl "
        >
          <div className="py-8 px-4">
            <h1
              className="flex items-center gap-3 text-xl sm:text-3xl
          font-bold text-justify sm:text-left"
            >
              <img src={travel} alt="" className="max-h-15" />
            </h1>
            <p className="text-sm ">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nulla
              quaerat voluptas nostrum facere perferendis ratione fugit
              cupiditate nihil. Quis error at non expedita dicta harum magni
              nesciunt aliquam. Odit, dolores.
            </p>
            <br />
            <div className="flex items-center gap-3 mt-3">
              <FaLocationArrow />
              <p>Addis Ababa, Ethiopia</p>
            </div>
            <div className="flex items-center gap-3 mt-3">
              <FaMobileAlt />
              <p>+251905263942</p>
            </div>
            {/* social Handles */}
            <div>
              <div className="flex gap-3 items-center mt-6">
                <a href="#">
                  <FaFacebook className="text-2xl" />
                </a>
                <a href="#">
                  <FaInstagram className="text-2xl" />
                </a>
                <a href="#">
                  <FaLinkedin className="text-2xl" />
                </a>
              </div>
            </div>
          </div>
          {/* footer links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 col-span-2 md:pl-10">
            {/* First col Link */}
            <div>
              <div className="py-8 px-4">
                <h1 className="text-xl font-bold text-justify sm:text-left mb-3">
                  Important Links
                </h1>
                <ul className="flex flex-col">
                  {FooterLinks.map((items, index) => (
                    <li
                      className="cursor-pointer hover:translate-x-1 duration-300
                    hover:text-cyan-500! space-x-1 text-gray-500"
                      key={index}
                    >
                      <span>&#11162;</span>
                      <span>{items.title}</span>
                      <Link
                        to={items.Link}
                        // onClick={window.scrollTo(0, 0)}
                      ></Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {/* Second Col Link */}
            <div>
              <div className="py-8 px-4">
                <h1 className="text-xl font-bold text-justify sm:text-left mb-3">
                  Important Links
                </h1>
                <ul className="flex flex-col">
                  {FooterLinks.map((items, index) => (
                    <li
                      className="cursor-pointer hover:translate-x-1 duration-300
                    hover:text-cyan-500! space-x-1 text-gray-500"
                      key={index}
                    >
                      <span>&#11162;</span>
                      <span>{items.title}</span>
                      <Link
                        to={items.Link}
                        // onClick={window.scrollTo(0, 0)}
                      ></Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {/* Third Col Link */}
            <div>
              <div className="py-8 px-4">
                <h1 className="text-xl font-bold text-justify sm:text-left mb-3">
                  Important Links
                </h1>
                <ul className="flex flex-col">
                  {FooterLinks.map((items, index) => (
                    <li
                      className="cursor-pointer hover:translate-x-1 duration-300
                    hover:text-cyan-500! space-x-1 text-gray-500"
                      key={index}
                    >
                      <span>&#11162;</span>
                      <span>{items.title}</span>
                      <Link
                        to={items.Link}
                        // onClick={window.scrollTo(0, 0)}
                      ></Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        {/* footer copy right section  */}
        <div>
          <div className="bg-cyan-600 py-5 text-center border-t-2 border-gray-300/50
          text-white">
            @copyright 2025 all rights reserved  || Made with 💓
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
