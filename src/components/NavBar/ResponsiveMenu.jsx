import React from "react";
import { FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

const navbarLinks =[
  {
    name: "Home",
    link: "/",
  },
  {
    name: "Blogs",
    link: "/blogs",
  },
  {
    name: "BestPlace",
    link: "/places",
  },
  {
    name: "About",
    link: "/about",
  },
];
const ResponsiveMenu = ({ showMenu, setShowMenu }) => {
  return (
    <div
      className={`${showMenu ? "left-0" : "-left-full"}
        fixed bottom-0 top-0 z-20 flex h-screen w-[75%]
        flex-col justify-between bg-white dark:bg-gray-900
        dark:text-white px-8 pb-6 pt-16 text-black transition-all duration-200
        md:hidden rounded-r-xl shadow-md`}
    >
      <div className="navbar_card">
        {/* Top Section */}
        <div className="flex justify-start gap-3 items-center">
          <FaUserCircle size={50} className="text-gray-500" />
          <div className="text-gray-500">
            <h1>Hello User</h1>
            <h1 className="text-sm text-slate-500">Premium User</h1>
          </div>
        </div>
        {/* NavBar Section */}
        <div className="text-black mt-12">
          <ul className="space-y-2 text-xl">
            {navbarLinks.map(({name,link})=>(
              <li key={name}>
                <Link
                onClick={()=>{setShowMenu(false)}}
                to={link}
                className="mb-5 inline-block">
                {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ResponsiveMenu;
