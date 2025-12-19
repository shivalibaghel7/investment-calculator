import { useState } from "react";
import Calculator from "./components/Calculator"
import Header from "./components/Header"
import Result from "./components/Result"

function App() {

  const [userInput, setuserInput] = useState({
    initialInvestment: 1000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10
  })

  const isInputvalid = userInput.duration > 0;

  const handleChange = (identifier, value) => {
    if (!Number.isNaN(value))
      setuserInput((prev) => (
        {
          ...prev,
          [identifier]: value
        }));
  }

  return (
    <>
      <Header />
      <Calculator userInput={userInput} handleChange={handleChange} />
      {isInputvalid ? <Result input={userInput} /> : <p className="center"> Please enter a duration value greater than zero.</p>}
    </>
  )
}

export default App
