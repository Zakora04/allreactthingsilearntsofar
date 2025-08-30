type CardProps = {
  pic?: string;
  text: string;
  text1: string;
  text2: string;
  text3: string;
};

const Card = ({ text, text1, text2, text3, pic }: CardProps) => {
  return (
    <>
      <div className=" flex items-center justify-center">
        <div className="w-60 h-130 font text-white bg-black rounded-md ">
          <img className="w-60 h-80 object-cover " src={pic} />
          <p>{text}</p>
          <p>{text1}</p>
          <p>{text2}</p>
          <p>{text3}</p>
        </div>
      </div>
    </>
  );
};

export default Card;
