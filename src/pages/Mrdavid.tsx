// import React, { useReducer, useState } from "react";

// interface Add {
//   count: number;
// }

// type Adder = { type: "Increment" } | { type: "Delete" } | { type: "UPDATE" }|{type:"set" ,payload: [] }
// const todoReducer = (state: Add, action: Adder) => {
//   switch (action.type) {
//     case "Increment":
//       return [
//         ...state,
//         { id: Date.now(), text: action.payload, completed: false },
//       ];
//     case "Delete":
//       return state.filter((todo) => todo.id !== action.payload);
//     case "UPDATE":
//       return state.map((todo) =>
//         todo.id === action.payload.id
//           ? { ...todo, text: action.payload.text }
//           : todo
//       );
//     default:
//       return state;
//   }
// };

// const TodoList: React.FC = () => {
//   const [todos, dispatch] = useReducer(todoReducer, []);
//   const [input, setInput] = useState("");
//   const [editId, setEditId] = useState(null);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!input.trim()) return;

//     if (editId) {
//       dispatch({
//         type: "UPDATE",
//         payload: { id: editId, text: input },
//       });
//       setEditId(null);
//     } else {
//       dispatch({ type: "ADD", payload: input });
//     }

//     setInput("");
//   };

//   const handleEdit = (todo) => {
//     setInput(todo.text);
//     setEditId(todo.id);
//   };

//   const handleDelete = (id) => {
//     dispatch({ type: "DELETE", payload: id });
//   };

//   return (
//     <div className="max-w-md mx-auto mt-10 p-4 bg-white rounded shadow">
//       <h1 className="text-2xl font-bold text-center mb-4">To-Do List</h1>

//       <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
//         <input
//           type="text"
//           placeholder="Enter a task"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           className="flex-grow p-2 border border-gray-300 rounded"
//         />
//         <button
//           type="submit"
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           {editId ? "Update" : "Add"}
//         </button>
//       </form>

//       <ul className="space-y-2">
//         {todos.map((todo) => (
//           <li
//             key={todo.id}
//             className="flex justify-between items-center p-2 border border-gray-200 rounded"
//           >
//             <span>{todo.text}</span>
//             <div className="flex gap-2">
//               <button
//                 onClick={() => handleEdit(todo)}
//                 className="text-yellow-600 hover:text-yellow-800"
//               >
//                 Edit
//               </button>
//               <button
//                 onClick={() => handleDelete(todo.id)}
//                 className="text-red-600 hover:text-red-800"
//               >
//                 Delete
//               </button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default TodoList;
