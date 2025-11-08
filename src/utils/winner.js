


export const CheckWinner=(board)=>{

    const lines=[
    [0, 1, 2],
    [3,4, 5],
    [6, 7, 8],

    [0,3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
]

for (let line of lines){
    const [a,b,c]=line;

    //check if 
    //1.there something in board[a] (not null)
    //2.board[a]== board[b]
    //3. board[a] == board[c]

    if (board[a] && board[a] === board[b] && board[a]=== board[c]){
        return {winner: board[a],line};

    }
}
//if no winner

if (board.every(cell => cell !==null)){
    return {winner:"Draw", line:[]}
}

//if no winner and the board is not full yet, return null (game continues)
return null;

}
