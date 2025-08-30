import { useEffect, useReducer, useState } from "react";

type Menu = { type: "Open" } | { type: "Closed" };

function menureduction(state: boolean, action: Menu): boolean {
  switch (action.type) {
    case "Open":
      return true;
    case "Closed":
      return false;
    default:
      return state;
  }
}

const Usered2 = () => {
  const [menuOpen, setmenuOpen] = useReducer(menureduction, false);
  const [scrolling, setscrolling] = useState(false);

  useEffect(() => {
    const scroll = () => {
      if (window.scrollY > 10) {
        setscrolling(true);
      } else {
        setscrolling(false);
      }
    };

    window.addEventListener("scrolled", scroll);
    return () => window.removeEventListener("scrolled", scroll);
  }, []);

  return (
    <header
      className={`h-30 w-320 justify-between items-center flex ${
        scrolling ? "bg-amber-400" : "bg-red-400"
      }`}
    >
      <div className="h-[50px] w-[100px] bg-blue-500 justify-center items-center flex text-black ml-12 rounded-2xl">
        LOGO
      </div>

      {menuOpen && (
        <nav>
          <ul>
            <li
              className="bg-amber-400"
              onClick={() => setmenuOpen({ type: "Open" })}
            >
              Home
            </li>
            <li
              className="bg-red-400"
              onClick={() => setmenuOpen({ type: "Closed" })}
            >
              About
            </li>
            <li onClick={() => setmenuOpen({ type: "Open" })}>Home</li>
          </ul>
        </nav>
      )}

      <>
        {menuOpen ? (
          <button
            className="bg-red-700 p-4"
            onClick={() => setmenuOpen({ type: "Closed" })}
          ></button>
        ) : (
          <button
            className="bg-blue-700 p-4"
            onClick={() => setmenuOpen({ type: "Open" })}
          ></button>
        )}
      </>
    </header>
  );
};

export default Usered2;


