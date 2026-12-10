import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Courses from "./pages/Courses.jsx";
import Contacts from "./pages/Contacts.jsx";
import Events from "./pages/Events.jsx";
import Blog from "./pages/Blog.jsx";
import SinglePost from "./pages/Blogs.jsx";
import CourseDetails from "./pages/Course.jsx";
import Header from "./sections/Header.jsx";
import SignInModal from "./sections/SignInModal.jsx";
import Event from "./pages/Event.jsx";
import { sampleCourses } from "./pages/Courses.jsx";

const App = () => {
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  return (
    <Router>
      <Header onLoginClick={() => setIsSignInOpen(true)} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/events" element={<Events />} />
        <Route path="/blog" element={<Blog />} />
        <Route
          path="/course/:id"
          element={<CourseDetails courses={sampleCourses} />}
        />
        <Route path="/blog/:id" element={<SinglePost />} />
        <Route path="/event/:id" element={<Event />} />
      </Routes>

      {/* МОДАЛКА */}
      <SignInModal
        isOpen={isSignInOpen}
        onClose={() => setIsSignInOpen(false)}
      />
    </Router>
  );
};

export default App;