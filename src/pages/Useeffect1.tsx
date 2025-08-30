import { useEffect, useState } from "react";

const Useffect1 = () => {
  const [state, setState] = useState("");
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setVisible((v) => !v), 5000);
    return () => clearTimeout(timer);
  }, [state]);
  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="text-yellow-700 text-4xl text-center">{state}</h1>
      {visible && <div className="w-[300px] h-[300px] bg-amber-700 m-8"></div>}
      <div>
        <button className="p-3 bg-blue-700 m-3" onClick={() => setState("We")}>
          We
        </button>
        <button
          className="p-3 bg-green-700 m-3"
          onClick={() => setState("are")}
        >
          are
        </button>
        <button
          className="p-3 bg-purple-700 m-3"
          onClick={() => setState("using")}
        >
          using
        </button>{" "}
        <button
          className="p-3 bg-red-700 m-3"
          onClick={() => setState("useEffect")}
        >
          useEffect
        </button>
      </div>
    </div>
  );
};

export default Useffect1;
