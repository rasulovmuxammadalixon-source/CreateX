import React from "react";
import { Link } from "react-router-dom";
import Footer from "../sections/Footer";

export const posts = [
  {
    id: 1,
    color: "hover:text-blue-400",
    title: "What is traffic arbitrage and does it really make money?",
    type: "Marketing",
    day: "September 4, 2020",
    time: "36 min",
    listen: "Listen",
    podcast:
      "Pharetra, ullamcorper iaculis viverra parturient sed id sed. Convallis proin dignissim lacus, purus...",
    img: "/public/blog/blog1.png",
  },
  {
    id: 2,    
    color: "hover:text-green-200",
    title: "What to do and who to talk to if you want to get feedback on the",
    type: "Management",
    day: "August 25, 2020",
    time: "45 min",
    listen: "Watch",
    podcast:
      "Neque a, senectus consectetur odio in aliquet nec eu. Ultricies ac nibh urna urna sagittis faucibus...",
    img: "/public/blog/blog2.png",
    author: {
      name: "Kristin Watson",
      role: "Curator of Marketing Course",
      avatar: "/authors/author.png",
    },
    tags: ["Marketing", "Traffic"],
    content: "Full article text here...",
  },
  {
    id: 3,
    color: "hover:text-yellow-600",
    title: "Should you choose a creative profession if you are attracted to",
    type: "Design",
    day: "August 8, 2020",
    time: "10 min",
    listen: "Read",
    podcast:
      "Curabitur nisl tincidunt eros venenatis vestibulum ac placerat. Tortor, viverra sed vulputate ultrices...",
    img: "/public/blog/blog3.png",
  },
  {
    id: 4,
    color: "hover:text-deep-purple-300",
    title: "What are color profiles and how they work in graphic design",
    type: "Design",
    day: "July 28, 2020",
    time: "36 min",
    listen: "Listen",
    podcast:
      "Aliquam vulputate hendrerit quam sollicitudin urna enim viverra gravida. Consectetur urna arcu...",
    img: "/public/blog/blog4.png",
  },
  {
    id: 5,
    color: "hover:text-red-200",
    title: "Startup: how to build a team that will live longer than a year",
    type: "Management",
    day: "July 15, 2020",
    time: "45 min",
    listen: "Watch",
    podcast:
      "Nisi, massa ut sit faucibus et diam. Faucibus at malesuada at justo scelerisque in nisi, urna...",
    img: "/public/blog/blog5.png",
  },
  {
    id: 6,
    color: "hover:text-gray-500",
    title: "What are color profiles and how they work in graphic design",
    type: "Design",
    day: "July 28, 2020",
    time: "30 min",
    listen: "Read",
    podcast:
      "Malesuada in augue mi feugiat morbi a aliquet enim. Elementum lacus, pellentesque etiam arcu...",
    img: "/public/blog/blog6.png",
  },
];

const Blog = () => {
  return (
    <>
      <section className="bg-gray-50">
        <div className="container mx-auto p-4">
          <div className="text-center mb-8">
            <p className="uppercase text-sm font-bold text-gray-500 mb-1">
              Our blog
            </p>
            <h3 className="text-3xl font-bold">Createx School Journal</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {posts.map((p) => (
              <Link key={p.id} to={`/blog/${p.id}`}>
                <div
                  key={p.title}
                  className="bg-white rounded-2xl shadow-md p-5 flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl cursor-pointer"
                >
                  <img
                    src={p.img}
                    alt={p.title}
                    className="h-70 w-full object-cover"
                  />
                  <div className="mt-4">
                    <nav className="flex gap-3 items-center mb-3">
                      <h1 className="text-sm text-gray-500">{p.type}</h1>
                      <nav className="flex gap-1 items-center">
                        <img
                          className="w-4 h-4"
                          src="public/icon/Blog2.png"
                          alt=""
                        />
                        <h1 className="text-sm text-gray-500">{p.day}</h1>
                      </nav>
                      <nav className="flex gap-1 items-center">
                        <img
                          className="w-4 h-4"
                          src="public/icon/Blog.png"
                          alt=""
                        />
                        <h1 className="text-sm text-gray-500 ">{p.time}</h1>
                      </nav>
                    </nav>
                    <h4 className="font-semibold text-left">{p.title}</h4>
                    <p className="text-sm text-gray-500 mt-2 text-left">
                      {p.podcast}
                    </p>
                    <nav className="flex gap-3 mt-5">
                      <h5 className="font-semibold">{p.listen}</h5>
                      <img src="public/icon/Blog3.png" alt="" />
                    </nav>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Blog;
