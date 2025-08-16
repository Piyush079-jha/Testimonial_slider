import "./App.css";
import React from "react";
import Data from "./Components/data";
import Testimonial from "./Components/Testimonials";

const App = () => {
  return (
    <div className="bg-gray-900 min-h-screen w-full flex flex-col items-center justify-start py-10">

      <div className="text-center mb-6">
        <h1 className="text-4xl font-bold text-white">Our Testimonials</h1>
        <div className="bg-violet-500 h-[4px] w-32 mx-auto mt-2 rounded-full"></div>
      </div>

      <div className="w-full flex justify-center px-4">
        <Testimonial Data={Data} />
      </div>
    </div>
  );
};

export default App;
