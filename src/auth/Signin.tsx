import { useState } from "react";
export interface User {
  email: string;
  password: string;
  firstname: string;
  lastname: string;
}

const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");

  const handleSignIn = () => {
    const findUser = users.find((e) => e.email === email);

    if (findUser) {
      alert("User Already exists");
      return;
    }
    const newUser: User = {
      email,
      password,
      firstname,
      lastname,
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Sign in successfull");

    setEmail("");
    setPassword("");
  };

  return (
    <div className="border border-red-600 flex flex-col w-2xl ">
      <form
        className="border m-5 border-green-600 flex flex-col items-center"
        action=""
        onSubmit={handleSignIn}
      >
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email..."
          className="h-[30px] border border-grey m-5"
        />
        <input
          type="text"
          value={firstname}
          onChange={(e) => setFirstname(e.target.value)}
          placeholder="Firstname"
          className="h-[30px] border border-grey m-5"
        />
        <input
          type="text"
          value={lastname}
          onChange={(e) => setLastname(e.target.value)}
          placeholder="Lastname"
          className="h-[30px] border border-grey m-5"
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
          className="h-[30px] border border-grey m-5"
        />
        <button type="submit" className="bg-amber-600 cursor-pointer p-[5px] ">
          Sign In
        </button>
      </form>
    </div>
  );
};

export default Signin;
