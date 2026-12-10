import React from "react";
import Footer from "../sections/Footer";
import { Button } from "@material-tailwind/react";
import Blog from "../sections/Blog.jsx";
import { Link } from "react-router-dom";

/* ================= DATA ================= */

const stats = [
  { value: "1200", label: "students graduated" },
  { value: "84", label: "completed courses" },
  { value: "16", label: "qualified tutors" },
  { value: "5", label: "years of experience" },
];

const values = [
  {
    img: "/icon/About.png",
    title: "Structured Approach",
    text: "We provide a clear and organized learning path to ensure maximum efficiency.",
  },
  {
    img: "/icon/About2.png",
    title: "Professional Feedback",
    text: "Receive insightful feedback from industry experts to improve your skills.",
  },
  {
    img: "/icon/About3.png",
    title: "Efficiency",
    text: "Our programs are designed to save time while maximizing learning outcomes.",
  },
  {
    img: "/icon/About4.png",
    title: "Flexible Schedule",
    text: "Learn at your own pace with courses that adapt to your lifestyle.",
  },
];

const directions = [
  {
    img: "/category/Category1.png",
    title: "Marketing",
    desc: "Learn strategies to effectively reach your audience and grow your brand.",
    color: "text-green-600",
  },
  {
    img: "/category/Category2.png",
    title: "Management",
    desc: "Master leadership, project management, and team-building skills.",
    color: "text-blue-600",
  },
  {
    img: "/category/Category3.png",
    title: "HR & Recruiting",
    desc: "Understand HR processes, recruiting, and employee engagement.",
    color: "text-yellow-600",
  },
  {
    img: "/category/Category4.png",
    title: "Design",
    desc: "Develop your creative skills in UI, UX, and visual design.",
    color: "text-pink-600",
  },
  {
    img: "/category/Category5.png",
    title: "Development",
    desc: "Learn programming, web, and app development from scratch.",
    color: "text-purple-600",
  },
];

const steps = [
  {
    step: "STEP 1",
    title: "Watching online video lectures",
    text: "Start by learning the theory through our structured video lectures.",
  },
  {
    step: "STEP 2",
    title: "Passing tests",
    text: "Assess your knowledge with interactive tests after each module.",
  },
  {
    step: "STEP 3",
    title: "Curator's feedback",
    text: "Receive guidance and suggestions from your personal curator.",
  },
  {
    step: "STEP 4",
    title: "Corrections if needed",
    text: "Refine your work and improve your skills with hands-on corrections.",
  },
];

const team = [
  { name: "Dianne Russell", role: "Founder & CEO", img: "/courses/course-1.png" },
  { name: "Jerome Bell", role: "Founder & Program Director", img: "/courses/course-2.png" },
  { name: "Kristin Watson", role: "Marketer & Course Curator", img: "/courses/course-3.png" },
  { name: "Marvin McKinney", role: "Project Manager & Course Curator", img: "/courses/course-4.png" },
  { name: "Leslie Alexander Li", role: "HR & Recruiting Curator", img: "/courses/course-5.png" },
  { name: "Kathryn Murphy", role: "Marketing Analyst", img: "/courses/course-6.png" },
];

/* ================= COMPONENT ================= */

export default function About() {
  return (
    <div>
      {/* HERO */}
      <section className="container mx-auto flex flex-col lg:flex-row justify-between py-16 gap-12">
        <div className="lg:w-1/2 space-y-6">
          <p className="text-sm font-bold uppercase text-gray-500">About us</p>
          <h1 className="font-bold text-4xl lg:text-5xl">Createx Online School</h1>
          <h3 className="font-semibold text-lg lg:text-xl">
            A leader in online education with expert-led courses and programs.
          </h3>
          <p className="text-gray-700">
            We provide practical approaches to online learning, internships, and employment in top companies.
            Our programs help you master new skills from scratch, and we guide you in finding a job during your studies.
          </p>
          <div className="flex gap-5 mt-6">
            <Button variant="outlined" className="text-red-500 border-red-500">Explore events</Button>
            <Button color="red">Browse courses</Button>
          </div>
        </div>
        <img src="/illustration-about.png" alt="About illustration" className="lg:w-1/2 object-cover"/>
      </section>

      {/* STATS */}
      <section className="container mx-auto flex flex-col lg:flex-row items-center gap-16 py-24">
        <img src="/about.png" alt="About" className="w-full object-cover"/>
        <div className="grid gap-8 w-full">
          {stats.map((item) => (
            <div key={item.label} className="flex items-center gap-5 font-bold">
              <span className="text-red-500 text-4xl lg:text-5xl">{item.value}</span>
              <span className="text-gray-700">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="container mx-auto text-center mt-24">
        <h2 className="text-sm font-bold uppercase text-gray-500">We always stand for</h2>
        <h1 className="font-bold text-3xl lg:text-5xl mt-2">Our core values</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mt-12">
          {values.map((v) => (
            <div key={v.title} className="bg-white p-4 rounded-xl">
              <img src={v.img} alt={v.title} className="w-20 h-20 mx-auto mb-4"/>
              <h3 className="font-bold text-lg">{v.title}</h3>
              <p className="text-gray-600 mt-2">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DIRECTIONS */}
      <section className="container mx-auto text-center mt-24">
        <h2 className="text-sm font-bold uppercase text-gray-500">Our Main Directions</h2>
        <h1 className="font-bold text-3xl lg:text-5xl mt-2">What do we teach</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {directions.map((d) => (
            <Link to="/blog">
              <div key={d.title} className="bg-white rounded-xl shadow hover:shadow-xl transition-transform transform hover:-translate-y-2 duration-300 cursor-pointer overflow-hidden hover:text-red-600 text-black">
                <img src={d.img} alt={d.title} className="w-full h-48 object-cover"/>
                <div className="p-5 text-left">
                  <p className={`font-semibold ${d.color} text-lg`}>{d.title}</p>
                  <p className="text-gray-600 mt-2">{d.desc}</p>
                  <p className="flex items-center mt-4 gap-2 font-semibold">
                    Check courses
                    <img src="/icon/Blog3.png" alt="icon"/>
                  </p>
                </div>
              </div>
            </Link>
          ))}
          <div className="border border-dashed rounded-xl flex items-center justify-center text-gray-500 font-semibold p-10 text-center">
            New studying program<br/>coming soon…
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="container mx-auto mt-24">
        <h2 className="text-sm font-bold uppercase text-gray-500">Studying Process</h2>
        <h1 className="font-bold text-3xl lg:text-5xl mt-2">That's how we do it</h1>
        <div className="flex flex-col lg:flex-row justify-between items-center mt-10 gap-10">
          <div className="space-y-10 w-full lg:w-1/2">
            {steps.map((s) => (
              <div key={s.step}>
                <p className="text-sm font-bold uppercase text-gray-500">{s.step}</p>
                <h3 className="font-bold text-xl lg:text-2xl mt-1">{s.title}</h3>
                <p className="text-gray-600 mt-1">{s.text}</p>
              </div>
            ))}
          </div>
          <img src="/letidetka.png" alt="Process illustration" className="w-full lg:w-1/2 object-cover"/>
        </div>
      </section>

      {/* TEAM */}
      <section className="container mt-24 text-center ">
      <Link to="/courses">

        <h2 className="text-sm font-bold uppercase text-gray-500">Best tutors are all here</h2>
        <h1 className="text-3xl lg:text-5xl font-bold mb-10">Meet our team</h1>
        <div className="flex flex-wrap justify-center gap-6">
          {team.map((t) => (
            <div key={t.name} className="w-[300px] bg-white p-5 rounded-xl shadow hover:shadow-lg transition-transform transform hover:-translate-y-2 duration-300 cursor-pointer">
              <img src={t.img} alt={t.name} className="w-full h-65 object-cover rounded-lg mb-4"/>
              <h3 className="font-semibold text-lg">{t.name}</h3>
              <p className="text-gray-600">{t.role}</p>
            </div>
          ))}
        </div>
      </Link>
      </section>

      {/* LATEST POSTS */}
      <Blog />

      {/* NEWSLETTER */}
      <section className="w-full bg-[#fde2d8] py-24 relative overflow-hidden">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="text-sm font-bold uppercase text-gray-500">
            DON’T MISS ANYTHING
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Subscribe to the Createx School announcements
          </h2>
          <div className="flex justify-center items-center gap-4 mt-4">
            <input type="email" placeholder="Your working email" className="w-80 px-5 py-3 rounded outline-none"/>
            <button className="bg-red-500 text-white px-5 py-3 rounded-r-md font-semibold hover:bg-red-600">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
