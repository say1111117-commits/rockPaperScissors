// this is App.jsx
import { useState, useRef } from 'react'
import './App.css'
import HeadSection from './components/HeadSection'
import ResultScore from './components/ResultScore'
import DisplayMoves from './components/DisplayMoves'
import MoveBtns from './components/MoveBtns'
import ResetAuto from './components/ResetAuto'
import { RULES_MOVE } from './myData/data'

function App() {

  const [ playerMove, setPlayerMove ] = useState(null);
  const [ computerMove, setComputerMove ] = useState(null);
  const [ result, setResult ] = useState("");
  const [ score, setScore ] = useState({ Wins: 0, Ties: 0, Losses: 0 });

  const [ isAutoPlay, setIsAutoPlay ] = useState(false);
  const intervalID = useRef(null);

  const [ isPressed, setIsPressed ] = useState(null);

  const [ message, setMessage] = useState("")

  function theResult( player, computer ){
    if (player === computer){
      setResult('Tie\'d');
      setScore(currentScore => ({...currentScore, Ties: currentScore.Ties + 1}));
    }else if((RULES_MOVE[player] === computer)){
      setResult('Win');
      setScore(currentScore => ({...currentScore, Wins: currentScore.Wins + 1}));
    }else{
      setResult('Lose');
      setScore(currentScore => ({...currentScore, Losses: currentScore.Losses + 1}));
    }
  }

  return (
    <>
      <div id="mainContainer">
        <HeadSection />
        <ResultScore result={result} score={score} />

        <DisplayMoves 
          playerMove={playerMove} 
          computerMove={computerMove} 
          isAutoPlay={isAutoPlay}
        />

        <MoveBtns 
          setPlayerMove={setPlayerMove} 
          setComputerMove={setComputerMove} 
          setResult={theResult}
          setIsAutoPlay={setIsAutoPlay}
          intervalID={intervalID}

          isPressed={isPressed}
          setIsPressed={setIsPressed}
          setMessage={setMessage}
        />

        <ResetAuto 
          setPlayerMove={setPlayerMove} 
          setComputerMove={setComputerMove} 
          setResult={setResult}
          setScore={setScore}

          isAutoPlay={isAutoPlay}
          setIsAutoPlay={setIsAutoPlay}
          intervalID={intervalID}

          isPressed={isPressed}
          setIsPressed={setIsPressed}
        />
      </div>
    </>
  )
}

export default App
