import React from "react";
import { Button } from "@material-tailwind/react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section id="hero" className="bg-orange-50 py-20">
      <div className="container grid md:grid-cols-2 gap-8 items-center">
        <div>
          <p className="text-red-500 font-medium">Start learning</p>
          <h1 className="text-5xl font-bold mt-4 leading-tight">
            Enjoy studying <br /> with Createx <br /> Online Courses
          </h1>

          <div className="mt-8 flex gap-4">
            <Button color="red" className="px-6">
              <Link to="/about">About Us</Link>
            </Button>
            <Button
              variant="outlined"
              className="border-red-500 text-red-500 px-6"
            >
              <Link to="/courses">Explore Courses</Link>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-8 text-gray-700">
            <div>
              <p className="text-2xl font-bold">1200</p>
              Students
            </div>
            <div>
              <p className="text-2xl font-bold">84</p>
              Courses
            </div>
            <div>
              <p className="text-2xl font-bold">16</p>
              Tutors
            </div>
            <div>
              <p className="text-2xl font-bold">5</p>
              Years
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <img src="./public/illustration.png" alt="kk" />
        </div>
      </div>
    </section>
  );
}
