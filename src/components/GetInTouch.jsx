import React from "react";
import { FaArrowRight } from "react-icons/fa";

const GetInTouch = () => {
  return (
    <div className="max-w-4xl mx-auto my-10 px-6 mt-5">
      <div className="bg-blue-600 text-white rounded-2xl p-10 text-center shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Get In Touch</h2>
        <p className="mb-6 text-sm md:text-base leading-relaxed">
          Contact us now to enquire our plumbing services, whether you have a
          commercial project that requires support, or a domestic plumbing task
          that needs the attention of a trusted professional.
        </p>
        <button className="flex mx-auto items-center justify-center gap-2 bg-white text-blue-600 font-semibold px-5 py-2 rounded-md shadow-md hover:bg-gray-100 transition">
          Book a Professional Plumber
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default GetInTouch;
