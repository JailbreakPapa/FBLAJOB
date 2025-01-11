import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { BiLogOut } from "react-icons/bi";
import Cookies from "js-cookie";
import { useRouter } from "next/router";
import { GiHamburgerMenu } from "react-icons/gi";
import { setUserData } from "@/Utils/UserSlice";
import { AiFillCaretDown, AiFillCaretUp } from "react-icons/ai";

export default function NavBar() {
  const dispatch = useDispatch();
  const [openJobs, setOpenJobs] = useState(false);

  useEffect(() => {
    dispatch(
      setUserData(
        localStorage.getItem("user")
          ? JSON.parse(localStorage.getItem("user"))
          : null
      )
    );
  }, [dispatch]);

  const Router = useRouter();
  const user = useSelector((state) => state.User.userData);

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, isScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      isScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLogout = () => {
    Cookies.remove("token");
    localStorage.removeItem("user");
    Router.reload();
  };

  return (
    <>
      <div
        className={`fixed top-4 left-1/2 transform -translate-x-1/2 ${
          scrolled ? "bg-indigo-600/90" : "bg-indigo-500"
        } w-11/12 max-w-7xl px-6 h-20 flex items-center justify-between text-white shadow-xl rounded-full z-50 transition-all duration-300`}
      >
        <div className="flex items-center space-x-4">
          <p className="text-2xl font-bold tracking-wide">Bear Essentials</p>
        </div>
        <div className="hidden space-x-6 lg:flex">
          <Link
            href="/"
            className="px-4 py-2 text-sm font-medium transition rounded-full hover:bg-white hover:text-indigo-600"
          >
            Home
          </Link>
          <Link
            href="/frontend/postAJob"
            className="px-4 py-2 text-sm font-medium transition rounded-full hover:bg-white hover:text-indigo-600"
          >
            Post Jobs
          </Link>
          <Link
            href="/frontend/displayJobs"
            className="px-4 py-2 text-sm font-medium transition rounded-full hover:bg-white hover:text-indigo-600"
          >
            View Jobs
          </Link>
          <Link
            href="/frontend/dashboard"
            className="px-4 py-2 text-sm font-medium transition rounded-full hover:bg-white hover:text-indigo-600"
          >
            Dashboard
          </Link>
          <Link
            href="/frontend/contact"
            className="px-4 py-2 text-sm font-medium transition rounded-full hover:bg-white hover:text-indigo-600"
          >
            Contact
          </Link>
        </div>
        <div className="items-center hidden space-x-4 lg:flex">
          {user ? (
            <>
              <BiLogOut
                onClick={handleLogout}
                className="text-2xl transition cursor-pointer hover:text-red-500"
              />
              <p className="text-sm font-semibold">{user.name}</p>
            </>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="px-4 py-2 text-sm font-medium text-indigo-600 transition bg-white border border-transparent rounded-full hover:bg-indigo-600 hover:text-white"
              >
                Login
              </Link>
              <Link
                href="/auth/register"
                className="px-4 py-2 text-sm font-medium transition bg-indigo-600 border border-white rounded-full hover:bg-white hover:text-indigo-600"
              >
                Register
              </Link>
            </>
          )}
        </div>
        <div className="lg:hidden">
          <GiHamburgerMenu
            className="text-3xl cursor-pointer"
            onClick={() => setIsOpen((prev) => !prev)}
          />
        </div>
      </div>
      {isOpen && (
        <div className="absolute z-40 w-11/12 p-4 transform -translate-x-1/2 bg-indigo-500 shadow-lg top-24 left-1/2 max-w-7xl rounded-3xl lg:hidden">
          <div className="flex flex-col space-y-4">
            <Link
              href="/"
              className="px-4 py-2 text-sm font-medium rounded-full hover:bg-white hover:text-indigo-600"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <button
              onClick={() => setOpenJobs(!openJobs)}
              className="flex items-center justify-between px-4 py-2 text-sm font-medium rounded-full hover:bg-white hover:text-indigo-600"
            >
              Jobs {openJobs ? <AiFillCaretUp /> : <AiFillCaretDown />}
            </button>
            {openJobs && (
              <>
                <Link
                  href="/frontend/displayJobs"
                  className="px-4 py-2 text-sm font-medium rounded-full hover:bg-white hover:text-indigo-600"
                  onClick={() => setIsOpen(false)}
                >
                  View Jobs
                </Link>
                <Link
                  href="/frontend/postAJob"
                  className="px-4 py-2 text-sm font-medium rounded-full hover:bg-white hover:text-indigo-600"
                  onClick={() => setIsOpen(false)}
                >
                  Post Jobs
                </Link>
              </>
            )}
            <Link
              href="/frontend/dashboard"
              className="px-4 py-2 text-sm font-medium rounded-full hover:bg-white hover:text-indigo-600"
              onClick={() => setIsOpen(false)}
            >
              Dashboard
            </Link>
            <Link
              href="/frontend/contact"
              className="px-4 py-2 text-sm font-medium rounded-full hover:bg-white hover:text-indigo-600"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>
          <div className="mt-4">
            {user ? (
              <>
                <BiLogOut
                  onClick={handleLogout}
                  className="text-2xl transition cursor-pointer hover:text-red-500"
                />
                <p className="text-sm font-semibold">{user.name}</p>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="block px-4 py-2 text-sm font-medium text-indigo-600 transition bg-white rounded-full hover:bg-indigo-600 hover:text-white"
                >
                  Login
                </Link>
                <Link
                  href="/auth/register"
                  className="block px-4 py-2 text-sm font-medium text-white transition bg-indigo-600 rounded-full hover:bg-white hover:text-indigo-600"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
