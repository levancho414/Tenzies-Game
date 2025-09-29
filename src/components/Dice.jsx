export default function Dice(props) {
    return (
        <button 
        className="dice"
        style = {{backgroundColor: props.isHeld ? "#59E391" : "white"}}
        onClick={props.holdDice}
        aria-pressed={props.isHeld}
        aria-label = {`Dice with value ${props.value} is ${props.isHeld ? "held" : "not held"}`}
        >
            {props.value}
        </button>
    )
}