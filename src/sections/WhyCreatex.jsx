import React from "react";
import { Button } from "@material-tailwind/react";
import { Link } from "react-router-dom";

export default function WhyCreatex() {
  return (
    <section id="about" className="py-20">
      <div className="container grid md:grid-cols-2 gap-10 items-center">
        <img src="./public/why.png" />
        <div className="">
          <p className="text-sm font-bold uppercase text-gray-500 mb-3">
            Who we are
          </p>
          <h2 className="text-3xl font-bold mb-4">Why Createx?</h2>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <nav className="flex">
              <img className="p-1" src="./public/icon/Vector.png" />
              <p>
                A fermentum in morbi pretium aliquam adipiscing donec tempus
              </p>
            </nav>
            <nav className="flex">
              <img className="p-1" src="./public/icon/Vector.png" />
              <p>Vulputate placerat amet pulvinar lorem nisl</p>
            </nav>
            <nav className="flex">
              <img className="p-1" src="./public/icon/Vector.png" />
              <p>Consequat feugiat habitant gravida quisque elit bibendum id</p>
            </nav>
            <p>adipsicing sed</p>
            <nav className="flex">
              <img className="p-1" src="./public/icon/Vector.png" />
              <p>Etaim duis lobortis in fames ultrices commodo nibh.</p>
            </nav>
            <nav className="flex">
              <img className="p-1" src="./public/icon/Vector.png" />
              <p>Tincidunt sagittis neque sem ac eget</p>
            </nav>
            <nav className="flex">
              <img className="p-1" src="./public/icon/Vector.png" />
              <p>
                Ultiricies amet justo et eget quisque purus vulputate dapibus
                tortor
              </p>
            </nav>
          </ul>
          <Button color="red" className="mt-6 px-5 py-3">
            <Link to="/about">More about us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
