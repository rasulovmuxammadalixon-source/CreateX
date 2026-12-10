import React from "react";
import { Card, CardBody, Typography, Chip } from "@material-tailwind/react";
import { Link } from "react-router-dom";

const courses = [
  {
    category: "Marketing",
    title: "The Ultimate Google Ads Training Course",
    teacher: "Jerome Bell",
    price: "$100",
    img: "/public/courses/course-1.png",
  },
  {
    category: "Management",
    title: "Product Management Fundamentals",
    teacher: "Marvin McKinney",
    price: "$480",
    img: "./public/courses/course-2.png",
  },
  {
    category: "HR & Recruiting",
    title: "HR Management and Analytics",
    teacher: "Leslie Alexander Li",
    price: "$200",
    img: "/public/courses/course-3.png",
  },
  {
    category: "Marketing",
    title: "Brand Management & PR Communications",
    teacher: "Kristin Watson",
    price: "$530",
    img: "/public/courses/course-4.png",
  },
  {
    category: "Management",
    title: "Business Development Management",
    teacher: "Dianne Russell",
    price: "$400",
    img: "/public/courses/course-5.png",
  },
  {
    category: "Design",
    title: "Graphic Design Basic",
    teacher: "Guy Hawkins",
    price: "$500",
    img: "/public/courses/course-6.png",
  },
];

export default function FeaturedCourses() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-10">
          <div>
            <p className="text-sm font-bold uppercase text-gray-500 mb-3">
              READY TO LEARN?
            </p>
            <h2 className="text-4xl font-bold">Featured Courses</h2>
          </div>

          <button className="border border-orange-400 px-5 py-2 rounded text-orange-500 font-medium hover:bg-orange-50 transition">
            <Link to="/courses">View all courses</Link>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {courses.map((c) => (
            <Link to="/courses">
              <Card
                key={c.title}
                className="flex flex-row shadow-md hover:shadow-xl transition rounded-xl cursor-pointer"
              >
                <div className="w-1/3 bg-yellow-400 flex items-center justify-center rounded-l-xl">
                  <img src={c.img} alt={c.title} className="w-full" />
                </div>

                <CardBody className="w-2/3">
                  <Chip
                    value={c.category}
                    className="mb-3 w-fit text-white"
                    color={
                      c.category === "Marketing"
                        ? "green"
                        : c.category === "Management"
                        ? "blue"
                        : c.category === "Design"
                        ? "pink"
                        : "amber"
                    }
                  />

                  <Typography variant="h5" className="font-bold mb-2">
                    {c.title}
                  </Typography>

                  <div className="flex items-center gap-3 mt-4">
                    <p className="text-red-500 font-semibold text-lg">
                      {c.price}
                    </p>
                    <p className="text-gray-600 text-sm">by {c.teacher}</p>
                  </div>
                </CardBody>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
