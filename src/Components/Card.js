import React from "react";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";

const Card = ({ Data }) => {
  if (!Data) {
    return (
      <div className="text-center text-gray-600 p-6">
        No testimonial found
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center bg-white shadow-lg rounded-2xl p-8 w-[90%] md:w-[45rem] max-w-2xl mx-auto relative">
    
      <div className="mb-4">
        <img
          src={Data.image}
          alt={Data.name}
          className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-full border-2 border-slate-300 shadow-md"
        />
      </div>

      <h2 className="text-xl font-semibold text-gray-800">{Data.name}</h2>
      <p className="text-sm text-indigo-600 font-medium mb-4">{Data.job}</p>

      <div className="relative text-center px-6 text-gray-700 italic leading-relaxed">
        <FaQuoteLeft className="absolute left-0 top-0 text-indigo-400 text-xl" />
        <p className="mx-6">{Data.description}</p>
        <FaQuoteRight className="absolute right-0 bottom-0 text-indigo-400 text-xl" />
      </div>

     
    </div>
  );
};

export default Card;
