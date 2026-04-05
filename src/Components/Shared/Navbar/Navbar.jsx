import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  const link = (
    <>
      <li>
        <NavLink
          to={"/"}
          className={({ isActive }) =>
            `text-xl mr-2 font-semibold ${isActive ? "text-green-500 border border-green-500" : ""}`
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to={"/book"}
          className={({ isActive }) =>
            `text-xl mr-2 font-semibold ${isActive ? "text-green-500 border border-green-500" : ""}`
          }
        >
          Listed Book
        </NavLink>
      </li>
      <li>
        <NavLink
          to={"/read-page"}
          className={({ isActive }) =>
            `text-xl font-semibold ${isActive ? "text-green-500 border border-green-500" : ""}`
          }
        >
          Pages to Read
        </NavLink>
      </li>
    </>
  );
  return (
    <div className="container mx-auto">
      <div className="navbar bg-base-100">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
             {link}
            </ul>
          </div>
          <h1 className="font-bold text-xl">Book Vibe</h1>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {link}
          </ul>
        </div>
        <div className="navbar-end gap-3">
          <button className="btn btn-success text-white">Sing In</button>
          <button className="btn btn-accent text-white">Sing Up</button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
