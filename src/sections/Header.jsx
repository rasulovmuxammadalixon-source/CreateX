import React from "react";
import { Button } from "@material-tailwind/react";
import { Link } from "react-router-dom";

export default function Header({ onLoginClick }) {
  return (
    <>
      <header className="w-full py-5 bg-white shadow-sm">
        <div className="container flex items-center justify-between">
          <h1 className="text-3xl font-bold">
            <Link to="/">
              CREATE<span className="text-red-500">X</span>
            </Link>
          </h1>

          <nav className="hidden md:flex gap-6 text-gray-700">
            <Link to="/about">About Us</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/events">Events</Link>
            <Link to="/blog">Blogs</Link>
            <Link to="/contacts">Contacts</Link>
          </nav>

          <div className="flex items-center gap-5">
            <Link to="/contacts">
              <Button color="red" className="px-6 py-3">
                Get consultation
              </Button>
            </Link>
            <p className="cursor-pointer items-center flex gap-2">
              <img src="/public/icon/Header.png" alt="" />
              <button
                  onClick={onLoginClick}
                  className="font-semibold hover:text-red-500"
                >
                  Sign In
                </button>
            </p>
          </div>
        </div>
      </header>
    </>
  );
}
