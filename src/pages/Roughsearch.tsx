import { useState } from "react";

const cards = [
  { id: 1, title: "cardss", des: "everdayee" },
  { id: 2, title: "cards", des: "everdayq" },
  { id: 3, title: "card", des: "everday" },
];
const Search = () => {
  const [searchforcard, setsearchforcard] = useState("");
  const searching = cards.filter((sort) =>
    sort.title.toLowerCase().includes(searchforcard.toLowerCase())
  );
  return (
    <>
      <div className="bg-blue-500">
        <input
          type="text"
          placeholder="Search Cards Here....."
          value={searchforcard}
          onChange={(e) => setsearchforcard(e.target.value)}
        />
        {searching.map((self) => (
          <div
            key={self.id}
            className="bg-white h-[200px] w-[200px] flex justify-center items-center rounded-2xl flex-col p-4 font-serif"
          >
            <h3 className="font-bold text-lg font-serif">{self.title}</h3>
            <p className="text-center mt-2 font-serif">{self.des}</p>
          </div>
        ))
        }
      </div>
    </>
  );
};
export default Search;
