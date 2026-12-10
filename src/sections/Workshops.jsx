import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@material-tailwind/react";

export default function Lectures() {
  const events = [
    {
      day: "05",
      month: "August",
      time: "11:00 – 14:00",
      title:
        "Formation of the organizational structure of the company in the face of uncertainty.",
      type: "Online master-class",
    },
    {
      day: "24",
      month: "July",
      time: "11:00 – 12:30",
      title: "Building a customer service department. Best Practices.",
      type: "Online lecture",
    },
    {
      day: "16",
      month: "July",
      time: "10:00 – 13:00",
      title:
        "How to apply methods of speculative design in practice. Worldbuilding prototyping.",
      type: "Online workshop",
    },
  ];

  return (
    <section className="py-20 bg-orange-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <p className="uppercase text-sm font-bold text-gray-500 mb-1">
            Our events
          </p>
          <h3 className="text-3xl font-bold">Lectures & workshops</h3>
        </div>

        <div className="space-y-6">
          {events.map((event, i) => (
            <div
              key={i}
              className="bg-white rounded-lg shadow-sm p-6 flex flex-col md:flex-row justify-between items-center hover:shadow-xl transition"
            >
              <div className="flex items-start gap-4 w-full md:w-auto">
                <div className="text-red-500 text-4xl font-bold leading-none">
                  {event.day}
                </div>
                <div>
                  <p className="font-semibold">{event.month}</p>
                  <p className="text-gray-500 text-sm">{event.time}</p>
                </div>
              </div>

              <div className="flex-1 mt-4 md:mt-0 md:mx-6">
                <h4 className="font-bold text-lg">{event.title}</h4>
                <p className="text-sm text-gray-500 mt-1">{event.type}</p>
              </div>

              <button className="border border-red-500 text-red-500 px-4 py-2 rounded-md hover:bg-red-500 hover:text-white transition mt-4 md:mt-0">
                <Link to="/events">View more</Link>
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-3">Do you want more?</p>
          <Button color="red">Explore all events</Button>
        </div>
      </div>
    </section>
  );
}
