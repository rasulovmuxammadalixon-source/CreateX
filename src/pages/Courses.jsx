import React, { useState } from "react";
import Certificate from "../sections/Certificate.jsx";
import Footer from "../sections/Footer";
import { useNavigate } from "react-router";
import {
  Button,
  IconButton,
  Card,
  CardHeader,
  CardBody,
  Typography,
  Chip,
} from "@material-tailwind/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

export const sampleCourses = [
  { id: 1, title: "The Ultimate Google Ads Training Course", author: "Jerome Bell", price: 100, tag: "Marketing", image: "/public/courses/course-1.png", tagColor: "green" },
  { id: 2, title: "Product Management Fundamentals", author: "Marvin McKinney", price: 490, tag: "Management", image: "/public/courses/course-2.png", tagColor: "light-blue" },
  { id: 3, title: "HR Management and Analytics", author: "Leslie Alexander Li", price: 200, tag: "HR & Recruiting", image: "/public/courses/course-3.png", tagColor: "orange" },
  { id: 4, title: "Brand Management & PR Communications", author: "Kristin Watson", price: 530, tag: "Marketing", image: "/public/courses/course-4.png", tagColor: "green" },
  { id: 5, title: "Graphic Design Basic", author: "Guy Hawkins", price: 500, tag: "Design", image: "/public/courses/course-5.png", tagColor: "pink" },
  { id: 6, title: "Business Development Management", author: "Dianne Russell", price: 400, tag: "Management", image: "/public/courses/course-6.png", tagColor: "light-blue" },
  { id: 7, title: "Highload Software Architecture", author: "Brooklyn Simmons", price: 600, tag: "Development", image: "/public/courses/course-7.png", tagColor: "purple" },
  { id: 8, title: "Human Resources - Selection and Recruitment", author: "Kathryn Murphy", price: 150, tag: "HR & Recruiting", image: "/public/courses/course-8.png", tagColor: "orange" },
  { id: 9, title: "User Experience: Human-centered Design", author: "Cody Fisher", price: 240, tag: "Design", image: "/public/courses/course-9.png", tagColor: "pink" },
];

const tagColorsMap = {
  'Marketing': 'green',
  'Management': 'blue',
  'HR & Recruiting': 'orange',
  'Design': 'pink',
  'Development': 'purple',
};

const CourseCard = ({ course }) => {
  const navigate = useNavigate()
  const chipColor = tagColorsMap[course.tag] || 'gray';

  return (
    <Card onClick={() => navigate(`/course/${ course.id}`)}
      className="cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg">
      <CardHeader
        floated={false}
        color="blue-gray"
        className="relative h-69 rounded-b-none p-0 overflow-hidden"
      >
        <div className="h-full w-full  flex items-center justify-center">

          <img
            src={course.image}
            alt={course.title}
            className="h-30 w-full justify-center"
          />
        </div>
      </CardHeader>
      <CardBody className="p-4">
        <Chip
          value={course.tag}
          color={chipColor}
          className="w-fit mb-3 text-xs font-semibold py-1 px-3"
        />
        <Typography variant="h5" color="blue-gray" className="mb-2 text-base font-semibold min-h-[3rem]">
          {course.title}
        </Typography>
        <Typography variant="small" color="gray" className="font-normal text-sm">
          <span className="font-bold text-black mr-1">${course.price}</span> by {course.author}
        </Typography>
      </CardBody>
    </Card>
  );
};

const Courses = () => {
  const [visible, setVisible] = useState(9);
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("All");

  const filterTags = [
    "All",
    "Marketing",
    "Management",
    "HR & Recruiting",
    "Design",
    "Development",
  ];

  const filtered = sampleCourses.filter((c) => {
    const matchesTag = activeTag === "All" || c.tag === activeTag;
    const matchesQuery =
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.tag.toLowerCase().includes(query.toLowerCase()) ||
      c.author.toLowerCase().includes(query.toLowerCase());

    return matchesTag && matchesQuery;
  });

  return (
    <>
      <div className="min-h-screen flex flex-col items-center py-10 px-4 bg-white">
        <header className="w-full max-w-6xl">

          <section>
            <div className="flex justify-center my-6">
              <Typography variant="h4" color="gray" className="font-normal uppercase tracking-widest text-sm">
                Enjoy our studying!
              </Typography>
            </div>
            <h2 className="text-center text-4xl font-extrabold mb-12 text-gray-800">
              Our online courses
            </h2>

            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
              <div className="flex gap-2 flex-wrap">
                {filterTags.map((t) => (
                  <Button
                    key={t}
                    variant={activeTag === t ? "filled" : "text"}
                    color={activeTag === t ? "red" : "blue-gray"}
                    size="sm"
                    onClick={() => setActiveTag(t)}
                    className={`text-sm py-2 px-4 rounded-md shadow-none ${activeTag !== t ? 'hover:bg-red-50/50' : ''}`}
                  >
                    {t}
                  </Button>
                ))}
              </div>

              <div className="flex items-center border border-gray-300 rounded-md overflow-hidden bg-white w-full max-w-xs md:max-w-sm">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search course..."
                  className="px-4 py-2 w-full focus:outline-none text-sm"
                />
                <IconButton size="sm" variant="text" className="rounded-none">
                  <MagnifyingGlassIcon className="h-4 w-4 text-gray-500" />
                </IconButton>
              </div>
            </div>
          </section>

          <hr className="my-8" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.length > 0 ? (
              filtered.slice(0, visible).map((course) => (
                <CourseCard key={course.id} course={course} />
              ))
            ) : (
              <div className="lg:col-span-3 text-center p-10 text-gray-600">
                <Typography variant="lead">No courses found matching your criteria.</Typography>
              </div>
            )}
          </div>

          {visible < filtered.length && (
            <div className="flex justify-center mt-12">
              <Button onClick={() => setVisible((v) => v + 3)} variant="outlined" color="red">
                Load more
              </Button>
            </div>
          )}
        </header>

        <section className="mt-16 bg-gray-50 p-12 rounded-lg w-full max-w-6xl">
          <h3 className="text-center text-2xl font-bold mb-6">
            What our students say
          </h3>

          <div className="max-w-3xl mx-auto bg-white p-8 rounded shadow">
            <p className="text-gray-600 mb-4">
              “Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pulvinar
              neque pharetra arcu diam maecenas diam integer in.”
            </p>
            <div className="flex items-center gap-3">
              <img
                src="https://i.pravatar.cc/40?img=5"
                alt="student"
                className="w-10 h-10 rounded-full"
              />
              <div>
                <div className="font-semibold">Eleanor Pena</div>
                <div className="text-xs text-gray-500">Product Designer</div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Certificate />
      <Footer />
    </>
  );
};

export default Courses;