import { useState, useEffect } from "react";
import Die from "./components/Die";
import { nanoid } from "nanoid";
import ReactConfetti from "react-confetti";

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

  const [dieNumber, setDieNumber] = useState(() => generateAllNewDice());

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
    if (!gameWon) {
      setDieNumber((prevDies) =>
        prevDies.map((die) =>
          !die.isHeld ? { ...die, value: Math.ceil(Math.random() * 6) } : die,
        ),
      );
    } else {
      setDieNumber(generateAllNewDice());
    }
  }

  const gameWon =
    dieNumber.every((die) => die.isHeld) &&
    dieNumber.every((die) => die.value === dieNumber[0].value);

  const [width, setWidth] = useState();
  const [height, setHeight] = useState();
  useEffect(() => {
    function windowWidth() {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
    }
    window.addEventListener("resize", windowWidth);
  }, [width, height]);
  return (
    <main>
      {gameWon && <ReactConfetti height={height} width={width} />}
      <div aria-live="polite" className="sr-only">
        {gameWon && (
          <p>Congratulations! You won! Press "New Game" to start again.</p>
        )}
      </div>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">
        Roll until all dice are the same. Click each die to freeze it at its
        current value between rolls.
      </p>
      <div className="dice-container">{dies}</div>

      <button className="roll-dice" onClick={handleClick}>
        {gameWon ? "New Game" : "Roll Dice"}
      </button>
    </main>
  );
}

export default App;
