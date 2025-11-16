import { useState } from 'react'
import PlayerThrow from './components/PlayerThrow';
import ComputerThrow from './components/ComputerThrow';
import ResultDisplay from './components/ResultDisplay';
import ScoreBoard from './components/ScoreBoard';
import './App.css';
import './components/GameStyles.css';

function App() {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState('Make your choice');
  const [isDeciding, setIsDeciding] = useState(false);
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [ties, setTies] = useState(0);
  const [gameKey, setGameKey] = useState(0);

  // Handle player choice
  const handlePlayerChoice = (choice) => {
    setPlayerChoice(choice);
    setIsDeciding(true);
    setComputerChoice(null);
    setResult('Computer is thinking...');
  };

  // Handle computer animation
  const handleAnimation = (computerFinalChoice) => {
    setComputerChoice(computerFinalChoice);
    setIsDeciding(false);
    determineWinner(playerChoice, computerFinalChoice);
  };

  // Determine winner from choices
  const determineWinner = (player, computer) => {
    if (player === computer) {
      setResult('Its a Tie!');
      setTies(prevTies => prevTies + 1);
    } else if (
      (player === 'rock' && computer === 'scissors') || (player === 'paper' && computer === 'rock') ||
      (player === 'scissors' && computer === 'paper')
    ) {
      setResult('YOU WIN!');
      setWins(prevWins => prevWins + 1);
    } else {
      setResult('YOU LOSE!');
      setLosses(prevLosses => prevLosses + 1);
    }
  };

  // Reset game
  const handleReset = () => {
    console.log('Reset button clicked!');
    console.log('Before reset - Wins:', wins, 'Losses:', losses, 'Ties:', ties);

    setPlayerChoice(null);
    setComputerChoice(null);
    setResult('Make your choice!');
    setIsDeciding(false);
    setWins(0);
    setLosses(0);
    setTies(0);
    setGameKey(prevKey => prevKey + 1);
  };

  return (
    <div className="app">
      <h1 className="title">Rock Paper Scissors Game. Go!</h1>

      <PlayerThrow onPlayerChoice={handlePlayerChoice} selectedChoice={playerChoice} isGameInProgess={isDeciding}/>

      <ComputerThrow key={gameKey} isDeciding={isDeciding} onDecisionMade={handleAnimation}/>

      <ResultDisplay result={result} />

      <ScoreBoard wins={wins} losses={losses} ties={ties} onReset={handleReset} />

    </div>
  )
}

  export default App;