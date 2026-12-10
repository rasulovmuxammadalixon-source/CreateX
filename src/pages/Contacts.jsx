import React from "react";
import Footer from "../sections/Footer";
import { Button } from "@material-tailwind/react";

const Contacts = () => {
  return (
    <>
      <div className="w-full bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 border p-8 rounded-lg shadow-sm">

            <div>
              <h4 className="text-sm font-semibold text-gray-500 mb-2">CONTACT INFO</h4>
              <h2 className="text-3xl font-bold mb-6">Get in touch</h2>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-xl">💬</span>
                  <div>
                    <p className="text-sm text-gray-500">Talk to us:</p>
                    <p className="font-semibold">hello@createx.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-xl">📞</span>
                  <div>
                    <p className="text-sm text-gray-500">Call:</p>
                    <p className="font-semibold">(405) 555-0128</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-xl">📍</span>
                  <div>
                    <p className="text-sm text-gray-500">Address:</p>
                    <p className="font-semibold">
                      2464 Royal Ln. Mesa, New Jersey 45463, USA
                    </p>
                  </div>
                </div>
              </div>

              <h4 className="text-sm font-semibold text-gray-500 mb-3">FOLLOW US:</h4>
              <div className="flex items-center gap-4 text-xl">
                <a href="#"><img src="/public/icon/Contacts1.png" alt="" /></a>
                <a href="#"><img src="/public/icon/Contacts2.png" alt="" /></a>
                <a href="#"><img src="/public/icon/Contacts3.png" alt="" /></a>
                <a href="#"><img src="/public/icon/Contacts4.png" alt="" /></a>
                <a href="#"><img src="/public/icon/Contacts5.png" alt="" /></a>
                <a href="#"><img src="/public/icon/Contacts6.png" alt="" /></a>
              </div>
            </div>

            <div className="w-full h-80 rounded-lg overflow-hidden shadow">
              <iframe
                title="map"
                src="https://maps.google.com/maps?q=New%20Jersey&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <img
            src="./public/illustration.png"
            alt="illustration"
            className="w-full max-w-md mx-auto"
          />

          <div>
            <h4 className="text-sm font-semibold text-gray-500 mb-2">ANY QUESTIONS?</h4>
            <h2 className="text-3xl font-bold mb-8">Drop us a line</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <input
                className="border px-3 py-2 rounded-md"
                placeholder="First Name*"
              />
              <input
                className="border px-3 py-2 rounded-md"
                placeholder="Last Name*"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <input
                className="border px-3 py-2 rounded-md"
                placeholder="Email*"
              />
              <input
                className="border px-3 py-2 rounded-md"
                placeholder="Phone*"
              />
            </div>

            <textarea
              className="border px-3 py-2 rounded-md w-full h-32 mb-4"
              placeholder="Message*"
            />

            <label className="flex items-start gap-2 mb-6 cursor-pointer text-sm">
              <input type="checkbox" className="mt-1" />
              <span>
                I agree to receive communications from Createx Online School
              </span>
            </label>

            <Button color="red">
              Send message
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contacts;