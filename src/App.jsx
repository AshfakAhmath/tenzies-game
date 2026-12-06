import { useState } from "react";
import Die from "./components/Die";
import { nanoid } from "nanoid";

function App() {
  function generateAllNewDice() {
    const randomNumber = [];
    for (let i = 0; i < 10; i++) {
      randomNumber[i] = Math.ceil(Math.random() * 6);
    }
    const randomNumberObject = randomNumber.map((number) => ({
      value: number,
      isHeld: false,
      id: nanoid(),
    }));
    return randomNumberObject;
  }

  const [dieNumber, setDieNumber] = useState(generateAllNewDice());

  function hold(id) {
    setDieNumber((prevDies) =>
      prevDies.map((die) =>
        id === die.id ? { ...die, isHeld: !die.isHeld } : die,
      ),
    );
  }

  const dies = dieNumber.map((dieObj) => {
    return (
      <Die
        value={dieObj.value}
        key={dieObj.id}
        isHeld={dieObj.isHeld}
        hold={hold}
        id={dieObj.id}
      />
    );
  });

  function handleClick() {
    setDieNumber((prevDies) =>
      prevDies.map((die) =>
        !die.isHeld ? { ...die, value: Math.ceil(Math.random() * 6) } : die,
      ),
    );
  }

  if (
    dieNumber.every((die) => die.isHeld) &&
    dieNumber.every((die) => die.value === dieNumber[0].value)
  ) {
    console.log("Game won");
  }

  return (
    <main>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">
        Roll until all dice are the same. Click each die to freeze it at its
        current value between rolls.
      </p>
      <div className="dice-container">{dies}</div>

      <button className="roll-dice" onClick={handleClick}>
        Roll Dice
      </button>
    </main>
  );
}

export default App;
