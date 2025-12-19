import { calculateInvestmentResults, formatter } from "../util/investment";

const Result = ({ input }) => {
  const resultData = calculateInvestmentResults(input);
  const initialInvestmentData = resultData[0].valueEndOfYear - resultData[0].interest - resultData[0].annualInvestment;

  const resultHeader = ['Year', 'Investment Value', 'Interest (Year)', 'Total Interest', 'Invested Capital'];

  return (
    <table id="result">
      <thead>
        <tr>
          {resultHeader.map(item =>
            <td key={item}>{item}</td>
          )}
        </tr>
      </thead>
      <tbody>

        {resultData.map(item => {
          const totalInterest = item.valueEndOfYear - item.annualInvestment * item.year - initialInvestmentData;
          const totalAmountInvested = resultData[0].valueEndOfYear - totalInterest;
          return <tr key={item.year}>
            <td > {item.year} </td>
            <td > {formatter.format(item.valueEndOfYear)} </td>
            <td > {formatter.format(item.interest)} </td>
            <td > {formatter.format(totalInterest)} </td>
            <td> {formatter.format(totalAmountInvested)} </td>
          </tr>
        }
        )}

      </tbody>

    </table>
  )
}

export default Result;