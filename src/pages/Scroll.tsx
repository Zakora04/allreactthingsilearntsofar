import { useState } from "react";

const cards = [
  { id: 1, title: "Credit Card", description: "For everyday Purchase" },
  { id: 1, title: "Debit Card", description: "Expenses and Expenditures" },
  { id: 1, title: "Account Balance", description: "Total balance Currently" },
  { id: 1, title: "Refund", description: "A payback or reversed payment" },
];

const Scroll: React.FC = () => {
  const [searchCard, setSearchCard] = useState("");
  const filterCards = cards.filter((e) =>
    (e.title + e.description).toLowerCase().includes(searchCard.toLowerCase())
  );
  return (
    <>
      <div className="bg-red-700 flex justify-center items-center h-[1000px] flex-col gap-20">
        <input
          type="text"
          placeholder="Search Cards Here....."
          value={searchCard}
          className="bg-white h-[50px] w-[400px] rounded-2xl font-serif"
          onChange={(e) => setSearchCard(e.target.value)}
        />

        <div className="flex flex-wrap justify-center gap-4 font-serif">
          {filterCards.length > 0 ? (
            filterCards.map((card) => (
              <div
                key={card.id}
                className="bg-white h-[200px] w-[200px] flex justify-center items-center rounded-2xl flex-col p-4 font-serif"
              >
                <h3 className="font-bold text-lg font-serif">{card.title}</h3>
                <p className="text-center mt-2 font-serif">
                  {card.description}
                </p>
              </div>
            ))
          ) : (
            <div className="bg-white h-[200px] w-[400px] flex justify-center items-center rounded-2xl">
              <p>Couldn't Find Card </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Scroll;
