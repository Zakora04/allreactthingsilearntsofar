import React from "react";
interface CardProps extends React.HtmlHTMLAttributes<HTMLDivElement> {
  buttoncontent: string;
  icon: string;
  duration: string;
  description: string;
}
const Cardss = ({
  buttoncontent,
  icon,
  duration,
  description,
  ...rest
}: CardProps) => {
  return (
    <div {...rest}>
      <p>{buttoncontent}</p>
      <p>{description}</p>
      <p>{icon}</p>
      <p>{duration}</p>
    </div>
  );
};

export default Cardss;
