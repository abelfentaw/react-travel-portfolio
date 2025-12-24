import React, {useState} from "react";
import { Link, NavLink } from "react-router-dom";
import { FaCaretDown } from "react-icons/fa";
import logo from "../../assets/travel.jpg";
import { HiMenuAlt3, HiMenuAlt1 } from "react-icons/hi";
import ResponsiveMenu from "./ResponsiveMenu.jsx"

const dropDown = [
  {
    names: "Our Services",
    link: "/#services",
  },
  {
    names: "Top Brands",
    link: "/#mobile_brands",
  },
  {
    names: "Location",
    link: "/#locations",
  },
];

const NavBar = ({handleOrderPopup}) => {

const [showMenu, setShowMenu]=useState(false)

const toggleMenu = () => {
    setShowMenu(!showMenu)
};
  return (
    <>
      <div className="fixed top-0 z-40 right-0 w-full bg-white text-black shadow-md">
        <div className="bg-linear-to-r from-sky-500 to-indigo-500 text-white">
          <div className="py-0.5 sm:block hidden">
            <div className="flex justify-between py-0.5">
              <p>20% Off on Next Booking</p>
              <p>Phone No. +251905263942 </p>
            </div>
          </div>
        </div>
        <div className="py-3 sm:py-0 mr-4 ">
          <div className="flex justify-between items-center">
            {/* logo section */}
            <div>
              <Link to="/" onClick={() => window.scrollTo(0, 0)}>
                <img src={logo} alt="logo Image" className="h-20" />
              </Link>
            </div>
            {/* Desktop Navbar section */}
            <div className="hidden md:block">
              {/* hidden md:block */}
              <ul className="flex item-center gap-6">
                <li className="py-4">
                  <NavLink
                    activeClassName="active"
                    to="/"
                    onClick={() => {
                      window.scrollTo(0, 0);
                    }}
                  >
                    Home
                  </NavLink>
                </li>
                <li className="py-4">
                  <NavLink
                    activeClassName="active"
                    to="/blogs"
                    onClick={() => {
                      window.scrollTo(0, 0);
                    }}
                  >
                    Blogs
                  </NavLink>
                </li>
                <li className="py-4">
                  <NavLink
                    activeClassName="active"
                    to="/places"
                    onClick={() => {
                      window.scrollTo(0, 0);
                    }}
                  >
                    Best Places
                  </NavLink>
                </li>
                <li className="py-4">
                  <NavLink
                    activeClassName="active"
                    to="/about"
                    onClick={() => {
                      window.scrollTo(0, 0);
                    }}
                  >
                    About
                  </NavLink>
                </li>
                {/* Drop down List */}
                <li className="py-4 relative group cursor-pointer">
                  <div className="flex group items-center">
                    <span>Quick List</span>
                    <span>
                      <FaCaretDown
                        className=" transition-all duration-500
                         group-hover:rotate-180"
                      />
                    </span>
                  </div>
                  <div
                    className="absolute -left-9 z-9999 hidden group-hover:block shadow-md 
                  text-black w-37.5 bg-white p-2"
                  >
                    <ul>
                      {dropDown.map((data) => {
                        return (
                          <li key={data.names}>
                            <a
                              className="inline-block w-full rounded-md p-2 hover:bg-cyan-300/20"
                              href={data.link}
                            >
                              {data.names}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </li>
              </ul>
            </div>
            {/* Book Now Button */}
            <div className="flex items-center gap-4">
              <button
              onClick={()=>{handleOrderPopup()}}
                className="bg-linear-to-r from-cyan-700 to-purple-800
                      rounded-full cursor-pointer hover:bg-linear-to-t hover:from-cyan-600 hover:to-purple-700
                      transition-all duration-600 text-white px-3 py-1.5"
              >
                Book Now
              </button>
              {/* Mobile Menu */}
              <div className="md:hidden block">
                {showMenu ? (
                  <HiMenuAlt3
                    onClick={toggleMenu}
                    className="cursor-pointer transition-all"
                    size={30}
                  />
                ) : (
                  <HiMenuAlt1
                    onClick={toggleMenu}
                    className="cursor-pointer transition-all"
                    size={30}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
        <ResponsiveMenu setShowMenu={setShowMenu} showMenu={showMenu}/>
      </div>
    </>
  );
};

export default NavBar;
