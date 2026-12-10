import React from "react";
import { Link } from "react-router-dom";

export default function HowWeDoIt() {
  const items = [
    { title: "Experienced Tutors" },
    { title: "Feedback & Support" },
    { title: "24/7 Online Library" },
    { title: "Community" },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto text-center">
        <p className="text-sm font-bold uppercase text-gray-500">
          Our benefits
        </p>
        <h3 className="text-3xl font-bold mt-2">That's how we do it</h3>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((el, i) => (
            <div
              key={i}
              className="border py-3 px-4 rounded-lg hover:border-red-500 transition cursor-pointer"
            >
              <p className="font-semibold">
                <Link to="/about">{el.title}</Link>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-10 items-center text-left">
          <div>
            <h4 className="text-2xl font-bold mb-4">Only practicing tutors</h4>
            <p className="text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse cursus massa at nulla placerat tristique. Mauris nec
              dui vel sapien varius faucibus. Sed non lorem vitae massa
              facilisis luctus. Suspendisse potenti.
            </p>
          </div>

          <div>
            <img
              src="./public/illustration2.png"
              alt="Tutors"
              className="w-full max-w-md mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
