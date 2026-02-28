import { useCallback, useState, useEffect, useRef } from "react";

import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [numberAll, setNumber] = useState(false);
  const [charAll, setChar] = useState(false);
  const [password, setPassword] = useState("");
  const passGenerator = useCallback(() => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (numberAll) str += "123456789";
    if (charAll) str += "!@#$%^&*()-+/*`";
    for (let i = 1; i < length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, numberAll, charAll, setPassword]);
  useEffect(() => {
    passGenerator()
  }, [length, passGenerator, charAll, numberAll]);
  // useRef
  const passwordRef=useRef(null);
  const handleClickButton=useCallback(()=>{
    passwordRef.current?.select();
    password.current?.setSelectionRange(0,12);
window.navigator.clipboard.writeText(password)
  },[password])



  return (
    <>
      <div className="w-full  max-w-md mx-auto shadow-lg rounded-lg px-4 my-8 text-orange-500  bg-gray-600 text-center">
        <h1 className="px-4 py-4 font-semibold text-xl text-white">
          password generator
        </h1>
        <div className="flex shadow rounded-lg overflow-hidden justify-center   mb-4 bg-black  ">
          <input
            type="text"
            value={password}
            placeholder="password"
            className="outline-none w-full py-1 px-3 bg-white rounded-l-4"
            readOnly
            ref={passwordRef}
          />
          <button className="px-2 py-2 capitalize font-semibold bg-blue-700 outline-none  shrink-0" onClick={handleClickButton}>
            copy
          </button>
        </div>
        <div className="mx-auto flex text-sm  gap-x-4">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label htmlFor="length">length:{length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              onChange={() => {
                setNumber((prev) => !prev);
              }}
            />
            <label htmlFor="number" className="">
              number
            </label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              onChange={() => {
                setChar((prev) => !prev);
              }}
            />
            <label htmlFor="char" className="">
              character
            </label>
          </div>
        </div>
      </div>
   
      
    </>
  );
}

export default App;
