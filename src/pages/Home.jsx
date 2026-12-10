import React from "react";
import Hero from "../sections/Hero";
import WhyCreatex from "../sections/WhyCreatex";
import FeaturedCourses from "../sections/FeaturedCourses";
import HowWeDoIt from "../sections/HowWeDoIt";
import Workshops from "../sections/Workshops";
import Certificate from "../sections/Certificate";
import Team from "../sections/Team";
import Testimonials from "../sections/Testimonials";
import Blog from "../sections/Blog";
import Footer from "../sections/Footer";

const Home =  () => {
  return (
    <div className="w-full">
      <Hero />
      <WhyCreatex />
      <FeaturedCourses />
      <HowWeDoIt />
      <Workshops />
      <Certificate />
      <Team />
      <Testimonials />
      <Blog />
      <Footer />
    </div>
  );
}
export default Home
