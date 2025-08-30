import {  useReducer } from "react";

type Menu = { type: "Open" } | { type: "Close" };

function Menureducer(state: boolean, action: Menu): boolean {
  switch (action.type) {
    case "Open":
      return true;
    case "Close":
      return false;
    default:
      return state;
  }
}

const Header = () => {
//   const [open, setopen] = useState(false);
  const [openmenu, setopenmenu] = useReducer(Menureducer, false);

//   useEffect(() => {
//     const scroll = () => {
//       if (window.screenY > 10) {
//         setopen(true);
//       } else {
//         setopen(false);
//       }
//     };


//     window.addEventListener("scrolled",scroll)
//     return () => window.removeEventListener("scrolled", scroll);
//   },[]);

  return (
    <>
  {openmenu && (
        <nav>
          <ul>
            <li
              className="bg-amber-400"
              onClick={() => setopenmenu({ type: "Open" })}
            >
              Home
            </li>
            <li
              className="bg-red-400"
              onClick={() => setopenmenu({ type: "Close" })}
            >
              About
            </li>
            <li onClick={() => setopenmenu({ type: "Open" })}>Home</li>
          </ul>
        </nav>

  )}
        {openmenu ? (
          <button
            className="bg-red-700 p-4"
            onClick={() => setopenmenu({ type: "Close" })}
          ></button>
        ) : (
          <button
            className="bg-blue-700 p-4"
            onClick={() => setopenmenu({ type: "Open" })}
          ></button>
        )}
      </>
  
    )}
export default Header;
