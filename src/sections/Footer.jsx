import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-6 mt-20">
      <div className="container mx-auto flex justify-between">
        <div className="w-80">
          <h2 className="text-white text-2xl font-bold mb-4">
            CREATE<span className="text-red-500">X</span>
          </h2>
          <p className="text-gray-400 leading-relaxed mb-6">
            Createx Online School is a place where anyone can start learning new
            skills and build their future.
          </p>

          <div className="flex gap-5 text-xl items-center">
            <a className="cursor-pointer hover:text-white">
              <img src="public/icon/Vector (1).png" alt="" />
            </a>
            <a className="cursor-pointer hover:text-white">
              <img src="public/icon/Vector (2).png" alt="" />
            </a>
            <a className="cursor-pointer hover:text-white">
              <img src="public/icon/Vector (3).png" alt="" />
            </a>
            <a className="cursor-pointer hover:text-white">
              <img src="public/icon/Vector (4).png" alt="" />
            </a>
            <a className="cursor-pointer hover:text-white">
              <img src="public/icon/Vector (5).png" alt="" />
            </a>
          </div>
        </div>

        {/* MENU 1 */}
        <div className="w-28">
          <h4 className="text-white text-lg font-semibold mb-4">Site Map</h4>
          <ul className="space-y-3 text-gray-400">
            <li>
              <Link to="/about">
                <a className="cursor-pointer hover:text-white">About Us</a>
              </Link>
            </li>
            <li>
              <Link to="/courses">
                <a className="cursor-pointer hover:text-white">Courses</a>
              </Link>
            </li>
            <li>
              <Link to="/events">
                <a className="cursor-pointer hover:text-white">Events</a>
              </Link>
            </li>
            <li>
              <Link to="/blog">
                <a className="cursor-pointer hover:text-white">Blog</a>
              </Link>
            </li>
            <li>
              <Link to="/contacts">
                <a className="cursor-pointer hover:text-white">Contacts</a>
              </Link>
            </li>
          </ul>
        </div>

        {/* MENU 2 */}
        <div className="w-28">
          <h4 className="text-white text-lg font-semibold mb-4">Courses</h4>
          <ul className="space-y-3 text-gray-400">
            <li>
              <Link to="/blog" className="cursor-pointer hover:text-white">Marketing</Link>
            </li>
            <li>
              <Link to="/blog" className="cursor-pointer hover:text-white">Management</Link>
            </li>
            <li>
              <Link to="/blog" className="cursor-pointer hover:text-white">Design</Link>
            </li>
          </ul>
        </div>

        <div className="w-44">
          <h5 className="font-semibold">CONTACT US</h5>
          <ul className="mt-3 text-gray-400 space-y-2">
            <nav className="flex gap-1 items-center cursor-pointer hover:text-white">
              <img src="public/icon/Footer.png" alt="" />
              <a>(405) 555-0128</a>
            </nav>
            <nav className="flex gap-1 items-center cursor-pointer hover:text-white">
              <img src="public/icon/Footer2.png" alt="" />
              <a>hello@createx.com</a>
            </nav>
          </ul>
        </div>

        <div className="w-60">
          <h4 className="text-white text-lg font-semibold mb-4">Subscribe</h4>
          <p className="text-gray-400 mb-4">
            Subscribe to our newsletter and get the latest updates.
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Your working email"
              className="px-4 py-3 w-full rounded-l-md bg-gray-800 text-gray-200 outline-none"
            />
            <button className="bg-red-500 text-white px-5 py-3 rounded-r-md font-semibold hover:bg-red-600">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-12 pt-6">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center px-4 text-sm text-gray-500">
          <p className="flex gap-1 items-center">
            © 2026 All rights reserved.Made with
            <img className="w-4 h-4" src="public/icon/Footer3.png" /> by Createx
            Studio
          </p>
          <div className="flex gap-6 mt-3 md:mt-0">
            <a
              href="#"
              cursor-pointer
              className="hover:text-white cursor-pointer transition-all duration-500"
            >
              GO TO TOP
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
