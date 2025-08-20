"use client";

import { useEffect, useState } from "react";

const Page = () => {
  const [result, setResult] = useState(0);
  const [input1, setInput1] = useState("");
  const [input2, setInput2] = useState("");
  const [operator, setOperator] = useState("+");
  const handleChange = (event) => {
    setInput1(event.target.value);
  };
  const handleChange2 = (event) => {
    setInput2(event.target.value);
  };
  const handleSelect = (event) => {
    setOperator(event.target.value);
  };
  // const calculate = () => {
  //   if (operator === "+") {
  //     setResult(Number(input1) + Number(input2));
  //   } else if (operator === "-") {
  //     setResult(Number(input1) - Number(input2));
  //   } else if (operator === "*") {
  //     setResult(Number(input1) * Number(input2));
  //   } else if (operator === "/") {
  //     setResult(Number(input1) / Number(input2));
  //   }
};
useEffect(() => {
  if (operator === "+") {
    setResult(Number(input1) + Number(input2));
  } else if (operator === "-") {
    setResult(Number(input1) - Number(input2));
  } else if (operator === "*") {
    setResult(Number(input1) * Number(input2));
  } else if (operator === "/") {
    setResult(Number(input1) / Number(input2));
  }
}, [input1, input2, operator]);
return (
  <div>
    <input
      placeholder="number1"
      type="number"
      value={input1}
      onChange={handleChange}
    />
    <select onChange={(e) => handleSelect(e)} value={operator}>
      <option value="+">+</option>
      <option value="-">-</option>
      <option value="*">*</option>
      <option value="/">/</option>
    </select>
    <input
      placeholder="number1"
      type="number"
      value={input2}
      onChange={handleChange2}
    />
    <button
    // onClick={calculate}
    >
      =
    </button>
    <div>{result}</div>
  </div>
);
// };
export default Page;
