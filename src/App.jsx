import {useState, useRef, useEffect} from "react"
import Dice from "./components/Dice"
import { nanoid } from "nanoid"
import Confetti from "react-confetti"
import Timer from "./components/Timer"
import './Timer.css'



export default function App() {
const [dice, setDice] = useState(() => allNewDice())
let gameWon = false
const firstRender = useRef(null)

if (
  dice.every(die => die.isHeld && die.value === dice[0].value)
) {
  console.log("You won!")
  gameWon = true
}


function Timer(){
  const [seconds, setSeconds] = useState(0)
  const [isActive, setIsActive] = useState(false)
  
  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(seconds => seconds + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);
  function toggle() {
    setIsActive(!isActive);
  }
  function reset() {
    setSeconds(0);
    setIsActive(false);
  }
  
  return (
    <div className="app">
      <div className="time">
        {seconds}s
      </div>
      <div className="row">
        <button className="button" onClick={toggle}>
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button className="button" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
    

  );

}

useEffect(() => {
  if (firstRender.current) {
    firstRender.current.focus();
  }
}, [gameWon]);
function generateNewDie() {
 
  const randomNumber = Math.ceil(Math.random() * 6)
  return({value:randomNumber, isHeld:false, id: nanoid()})

  
}

function allNewDice() {
  const newDice = []
  for (let i = 0; i < 10; i++) {
    newDice.push(generateNewDie())
  }
  return newDice
}



const diceElements = dice.map(num => <Dice 
  key = {num.id}
  value={num.value}
  isHeld={num.isHeld}
  holdDice={() => holdDice(num.id)}
  />)

function rollDiceBtn(){
  setDice(oldDice => oldDice.map(die =>{
    return die.isHeld ? die :{...die,value : Math.ceil(Math.random() * 6), id: nanoid()}
  }))
}

function holdDice(id){
  setDice(oldDice => {
    return oldDice.map(die => {
      return die.id === id ? {...die, isHeld: !die.isHeld} : 
      die
    })
  })

}


 return (
    <main>
      {gameWon && <Confetti />}
          
      <h1 className="title">Tenzies</h1>
      <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <Timer />
      <div className="dice-container">

        {diceElements}
       </div>
       {gameWon ? <button ref={firstRender} onClick={() => setDice(allNewDice())} className="roll-button">{"New Game"}</button> :
        <button ref={firstRender} onClick={rollDiceBtn} className="roll-button">{ "Roll"}</button> }
    </main>

    
  )
}