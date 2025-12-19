const Calculator = ({ userInput, handleChange }) => {

  return (
    <div id="user-input">
      <div className="input-group">
        <p>
          <label htmlFor="initial-investment"> Initial Investment </label>
          <input 
          required type="number"
            onChange={(e) => handleChange("initialInvestment", Number(e.target.value))}
            value={userInput.initialInvestment}
            id="initial-investment" />
        </p>

        <p>
          <label htmlFor="annual-investment"> Annual Investment </label>
          <input required type="number"
            onChange={(e) => handleChange("annualInvestment", Number(e.target.value))}
            value={userInput.annualInvestment}
            id="annual-investment" />

        </p>
      </div>

      <div className="input-group">
        <p>
          <label htmlFor="expected-return"> Expected Return </label>
          <input required type="number"
            onChange={(e) => handleChange("expectedReturn", Number(e.target.value))}
            value={userInput.expectedReturn}
            id="expected-return" />

        </p>
        <p>
          <label htmlFor="duration"> Duration </label>
          <input required type="number"
            onChange={(e) => handleChange("duration", +(e.target.value))}
            value={userInput.duration}
            id="duration" />
        </p>
      </div>
      {/* Number(e.target.value) or +(e.target.value) because e.target.value always takes string. */}
    </div >
  )
}

export default Calculator;