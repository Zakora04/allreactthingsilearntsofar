import { useState } from "react";

const Colorbox = () => {
  const [color, setColor] = useState("red");

  return (
    <div className="">
      <div className="p-10 rounded " style={{ backgroundColor: color }}></div>

      <div className="flex gap-4">
        <button
          className="px-4 py-2 bg-black text-white rounded"
          onClick={() => setColor("black")}
        >
          Black
        </button>
        <button
          className="px-4 py-2 bg-orange-400 text-white rounded"
          onClick={() => setColor("orange")}
        >
          Orange
        </button>

        <button
          className="px-4 py-2 bg-indigo-500 text-white rounded"
          onClick={() => setColor("indigo")}
        >
          Indigo
        </button>
        <button
          className="px-4 py-2 bg-violet-500 text-white rounded"
          onClick={() => setColor("violet")}
        >
          Violet
        </button>

        <button
          className="px-4 py-2 bg-teal-500 text-white rounded"
          onClick={() => setColor("teal")}
        >
          Teal
        </button>
      </div>
    </div>
  );
};
export default Colorbox;
