import React, { useEffect, useState } from 'react'
import ScoreBoard from './components/ScoreBoard';
import GameBoard from './components/GameBoard';
import { getAIMoveFromOpenRouter } from './utils/openRouter';
import {CheckWinner} from './utils/winner';

const App = () => {

  //state for 3*3 square (9 cells)

  const [board, setBoard ]=useState(Array(9).fill(null))

  //isPlayer turn?
  const [isPlayerTurn,setIsPlayerTurn]=useState(true);

  //who won?("x","o" or "Draw")
  const [winner,setWinner]=useState(null)

  //score Tracking 
  const [score,setScore]=useState({X:0, O:0})

 const handleClick=(i)=>{
   
  if (!isPlayerTurn || board[i] || winner) return;

  const newBoard=[...board]

  newBoard[i]="X"

  setBoard(newBoard)
  setIsPlayerTurn(false)

  }

  useEffect(()=>{

    //check if someone has won 
    const result=CheckWinner(board);

    if (result?.winner){
      setWinner(result.winner);
      setScore((prev)=>({
        ...prev,
        [result.winner]:prev[result.winner]+1 
      }))

      return;
    }

    //it's AI turn and game not over
    if (!isPlayerTurn && !winner){
        const aiTurn=async()=>{
          const move=await getAIMoveFromOpenRouter(board);
          
          if (move !==null && board[move] === null){
            const newBoard=[...board]
            newBoard[move]="O"
            setBoard(newBoard);
            setIsPlayerTurn(true)
          }
  
        }

        const timeOut=setTimeout(aiTurn,600);
        return ()=> clearTimeout(timeOut);
    }

  },[board,isPlayerTurn,winner])

  return (
    <div className='min-h-screen bg-[#0F172A] text-white flex flex-col items-center justify-center'>
        <h1 className='text-3xl font-bold mb-4'>Tic Tac TAI 🤖</h1>
        <ScoreBoard score={score}/>

        <GameBoard board={board} handleClick={handleClick}/>
         
         {winner &&(
          <div>
          {winner === "Draw" ? "it's Draw" : `${winner} wins`}
          <button>
             Play Again 
          </button>
          </div>
         )}
    </div>
      
    
  )
}

export default App
