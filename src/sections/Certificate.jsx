import React from "react";

export default function Certificate() {
  return (
    <section className="py-20 bg-white">
      <div className="container grid md:grid-cols-2 gap-2 items-start">
        <div>
          <p className="text-sm font-bold uppercase text-gray-500">
            Createx Certificate
          </p>
          <h3 className="text-4xl font-bold leading-snug mt-2">
            Your expertise will<br /> be confirmed
          </h3>
          <p className="text-gray-600 mt-10">
            We are accredited by international professional<br /> organizations and
            institutes:
          </p>
          <nav className="flex gap-5 mt-5">
            <img src="public/logo/logo.png" />
            <img src="public/logo/logo2.png" />
            <img src="public/logo/logo3.png" />
          </nav>
        </div>

        <div className="flex justify-center">
          <img
            src="public/certificate.png"
            alt="Certificate"
            className="w-full max-w-full drop-shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
