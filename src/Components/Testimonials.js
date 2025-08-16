import React from "react";
import Card from "./Card";
import { useState } from "react";

const Testimonial = (props) => {
  const [index, SetIndex] = useState(0);



  function PrevHandler() {
    if (index - 1 < 0) {
      SetIndex(Data.length - 1);
    } else {
      SetIndex(index - 1);
    }
  }

  function NextHandler() {
    if (index + 1 >= Data.length) {
      SetIndex(0);
    } else {
      SetIndex(index + 1);
    }
  }

  function SurpriseHandler() {
   let rndInx = Math.floor(Math.random() * Data.length);
   SetIndex(rndInx);
  }
  let Data = props.Data;
  return (
    <div>
      <Card Data={Data[index]} />

      <div className="flex gap-4 mt-6">
        <button
          className="bg-indigo-500 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-600 transition first-letter"
          onClick={PrevHandler}
        >
          Prev
        </button>
        <button
          className="bg-indigo-500 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-600 transition"
          onClick={NextHandler}
        >
          Next
        </button>
      </div>

      <div className="mt-4">
        <button
          className="bg-pink-500 text-white px-6 py-2 rounded-lg shadow hover:bg-pink-600 transition"
          onClick={SurpriseHandler}
        >
          Surprise Me
        </button>
      </div>
    </div>
  );
};

export default Testimonial;
