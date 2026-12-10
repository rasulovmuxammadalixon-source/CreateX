import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Team() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const team = [
    {
      name: "Dianne Russell",
      role: "Founder & CEO",
      img: "/public/courses/course-1.png",
    },
    {
      name: "Jerome Bell",
      role: "Founder & Program...",
      img: "/public/courses/course-2.png",
    },
    {
      name: "Kristin Watson",
      role: "Marketer, Curator...",
      img: "/public/courses/course-3.png",
    },
    {
      name: "Marvin McKinney",
      role: "PM, Curator of...",
      img: "/public/courses/course-4.png",
    },
    {
      name: "Leslie Alexander",
      role: "Assistant Director",
      img: "/public/courses/course-5.png",
    },
    {
      name: "Leslie Alexander",
      role: "Assistant",
      img: "/public/courses/course-6.png",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-sm font-bold uppercase text-gray-500 mb-1">
            Our team
          </p>
          <h3 className="text-3xl font-bold">Best tutors are all here</h3>
        </div>

        <div className="flex justify-end gap-4 mb-6 pr-2">
          <button
            ref={prevRef}
            aria-label="previous"
            className="w-10 h-10 rounded-full border border-gray-300 bg-white flex items-center justify-center shadow hover:bg-gray-100 transition-transform duration-200"
          >
            ‹
          </button>
          <button
            ref={nextRef}
            aria-label="next"
            className="w-10 h-10 rounded-full border border-gray-300 bg-white flex items-center justify-center shadow hover:bg-gray-100 transition-transform duration-200"
          >
            ›
          </button>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={24}
          slidesPerView={1.05}
          loop={true}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          breakpoints={{
            640: { slidesPerView: 1.5 },
            768: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3.2 },
            1280: { slidesPerView: 4 },
          }}
          className="px-2"
        >
          {team.map((t) => (
            <SwiperSlide key={t.name}>
              <Link to="/courses">
                <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <div
                    className="w-36 h-36 mb-4 rounded-full overflow-hidden border-4 border-white drop-shadow cursor-pointer"
                    style={{ boxShadow: "0 8px 24px rgba(16,24,40,0.08)" }}
                  >
                    <img
                      src={t.img}
                      alt={t.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h4 className="font-semibold text-lg">{t.name}</h4>
                  <p className="text-sm text-gray-500 mt-1">{t.role}</p>

                  <div className="flex gap-3 mt-4">
                    <a className="text-gray-400 hover:text-gray-700 transition">
                      🌐
                    </a>
                    <a className="text-gray-400 hover:text-gray-700 transition">
                      💬
                    </a>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
