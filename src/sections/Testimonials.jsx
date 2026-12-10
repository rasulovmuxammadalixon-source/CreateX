import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Testimonials() {
  return (
    <section className="py-20">
      <div className="container mx-auto">

        <div className="text-center mb-12">
          <p className="text-sm font-bold uppercase text-gray-500 mb-1">
            Testimonials
          </p>
          <h3 className="text-3xl font-bold">What our students say</h3>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          autoplay={{ delay: 5000 }}
          loop={true}
          navigation={true}
          pagination={{ clickable: true }}
          className="w-full max-w-5xl mx-auto"
        >
          <SwiperSlide>
            <div className="flex flex-col md:flex-row items-center gap-10 px-6 md:px-20 py-10">
              <img
                src="testi.png"
                alt="Student"
                className="w-40 h-40 rounded-full object-cover shadow-lg"
              />
              <div className="max-w-2xl">
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  “I have completed the Marketing course at Createx, and it was an
                  absolutely amazing experience. The lessons were structured
                  perfectly, the pacing was smooth, and the teachers explained
                  everything very clearly…”
                </p>
                <h4 className="font-bold text-xl">Dianne Russell</h4>
                <p className="text-gray-500">Marketing Student</p>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="flex flex-col md:flex-row items-center gap-10 px-6 md:px-20 py-10">
              <img
                src="testi3.png"
                alt="Student"
                className="w-40 h-40 rounded-full object-cover shadow-lg"
              />
              <div className="max-w-2xl">
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  “Createx is honestly the best online platform I’ve studied on.
                  I took the UX/UI course and the amount of practical knowledge…”
                </p>
                <h4 className="font-bold text-xl">Jerome Bell</h4>
                <p className="text-gray-500">UX Designer</p>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="flex flex-col md:flex-row items-center gap-10 px-6 md:px-20 py-10">
              <img
                src="testi2.png"
                alt="Student"
                className="w-40 h-40 rounded-full object-cover shadow-lg"
              />
              <div className="max-w-2xl">
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  “The Product Management program changed the way I think about
                  business and digital products…”
                </p>
                <h4 className="font-bold text-xl">Kristin Watson</h4>
                <p className="text-gray-500">Product Manager</p>
              </div>
            </div>
          </SwiperSlide>

        </Swiper>
      </div>
    </section>
  );
}
