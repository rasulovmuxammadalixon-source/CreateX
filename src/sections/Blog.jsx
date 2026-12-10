import React from "react";
import { Button } from "@material-tailwind/react";
import { Link } from "react-router-dom";

const Blog = () => {
  const posts = [
    {
      title: "What is traffic arbitrage and does it really make money?",
      type: "Marketing",
      day: "September 4, 2020",
      time: "36 min",
      listen: "Listen",
      podcast:
        "Pharetra, ullamcorper iaculis viverra parturient sed id sed. Convallis proin dignissim lacus, purus...",
      img: "public/blog/blog1.png",
    },
    {
      title:
        "What to do and who to talk to if you want to get feedback on the product",
      type: "Management",
      day: "August 25, 2020",
      time: "45 min",
      listen: "Watch",
      podcast:
        "Neque a, senectus consectetur odio in aliquet nec eu. Ultricies ac nibh urna urna sagittis faucibus...",
      img: "public/blog/blog2.png",
    },
    {
      title:
        "Should you choose a creative profession if you are attracted to creativity?",
      type: "Design",
      day: "August 8, 2020",
      time: "10 min",
      listen: "Read",
      podcast:
        "Curabitur nisl tincidunt eros venenatis vestibulum ac placerat. Tortor, viverra sed vulputate ultrices...",
      img: "public/blog/blog3.png",
    },
  ];

  return (
    <>
      <section id="blog" className="py-16 bg-gray-50">
        <div className="container mx-auto p-4">
          <div className="text-center flex justify-between items-center mb-8">
            <nav className="text-left">
              <p className="text-sm font-bold uppercase text-gray-500 mb-3">
                Our blog
              </p>
              <h3 className="text-3xl font-bold mb-6">Latest posts</h3>
            </nav>
            <nav>
              <Button color="red">
                <Link to="/blog">Go to blog</Link>
              </Button>
            </nav>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {posts.map((p) => (
              <Link to="/blog">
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
    </>
  );
};

export default Blog;
