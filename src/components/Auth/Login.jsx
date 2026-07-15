import React, { useState } from "react";

const Login = ({handleLogin}) => {
  
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const submitHandler = (e) => {
    handleLogin(email,password)
    
    
    e.preventDefault();
     setEmail('');
    setPassword('');
  };

  return (
    <div className="flex w-screen h-screen items-center justify-center">
      <div className="border-2 rounded-xl border-emerald-600 p-20 ">
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex flex-col items-center justify-center"
        >
          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            required
            className="border-2 border-emerald-600 py-3 px-5 text-xl outline-none bg-transparent placeholder:text-gray-400 rounded-full"
            type="email"
            placeholder="Enter your email"
          />
          <input
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            className="border-2 border-emerald-600 py-3 px-5 text-xl outline-none bg-transparent mt-3 placeholder:text-gray-400 rounded-full"
            type="password"
            placeholder="Enter password"
          />
          <button className="border-none mt-5  bg-emerald-600 py-3 px-27 text-xl outline-none text-white rounded-full">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
