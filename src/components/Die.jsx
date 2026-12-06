function Die(props) {
  return (
    <button
      onClick={() => props.hold(props.id)}
      style={{ backgroundColor: props.isHeld ? "#59E391" : "#FFFFFF" }}
      aria-pressed={props.isHeld}
      aria-label={`Die with value ${props.value}, 
            ${props.isHeld ? "held" : "not held"}`}
    >
      {props.value}
    </button>
  );
}

export default Die;
