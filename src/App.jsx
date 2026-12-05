import { useState } from "react";
import Die from "./components/Die";
import { nanoid } from "nanoid";

function App() {
  function generateAllNewDice() {
    const randomNumber = [];
    for (let i = 0; i < 10; i++) {
      randomNumber[i] = Math.ceil(Math.random() * 6);
    }
    const randomNumberObject = randomNumber.map((number) => ({value: number, isHeld: false, id: nanoid()}))
    return randomNumberObject;
  }

  const [dieNumber, setDieNumber] = useState(generateAllNewDice());

  const dies = dieNumber.map((dieObj) => {
    return <Die value={dieObj.value} key={dieObj.id} isHeld={dieObj.isHeld}/>;
  });

  function handleClick() {
    setDieNumber(generateAllNewDice());
  }

  return (
    <main>
      <div className="dice-container">{dies}</div>

      <button className="roll-dice" onClick={handleClick}>Roll Dice</button>
    </main>
  );
}

export default App;
