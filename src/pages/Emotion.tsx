import React from "react";
import styled from "@emotion/styled";
// import { Link } from "react-router-dom";

const Emotion: React.FC = () => {
  return (
    <>
      <Header>
        <Logoholder>LOGO</Logoholder>
        <Navs>
          {/* <Link to="/home"> */}
            <li>Home</li>
          {/* </Link> */}
          <li>Contact</li>
          <li>About</li>
        </Navs>
      </Header>
    </>
  );
};

const Header = styled.div`
  padding: 25px;
  background-color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: green;
  box-shadow: 10px 10px 10px blue;
`;
const Logoholder = styled.div`
  width: 40%;
  font-weight: 900;
  font-size: 40px;
`;

const Navs = styled.div`
  display: flex;
  font-weight: 900;
  font-size: 20px;
  gap: 15px;
  list-style: none;
  justify-content: space-between;
  cursor: pointer;
`;
export default Emotion;
