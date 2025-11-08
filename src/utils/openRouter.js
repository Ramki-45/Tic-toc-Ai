

export const getAIMoveFromOpenRouter= async(board)=>{

    const systemPrompt=`
        You are smart Tic Tac Toe AI playing as "O".

        Your goal:
        1.win if possible 
        2.Block the opponent if they are about to win
        3.Otherwise: choose center > corner > side

        only return ONE number (0-8). Do not explain.
    
    `

    const userPrompt=`
    Current board: ${JSON.stringify(board)}

    Each cell is indexed like this:
    [0][1][2]
    [3][4][5]
    [6][7][8]

    "O" = you (AI)
    "X" =human
    null =empty
    
    what is your move?`

    const getMoveFromAi=async()=>{
        const response=await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method:"POST",
            headers:{
                Authorization:`Bearer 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`,
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                model:"deepseek/deepseek-r1",
                temperature:0.2,
                messages:[
                    {role:"system",content:systemPrompt},
                    {role:"user", content:userPrompt}
                ]

            })
        })

        console.log(response)

        const data=await response.json();
        console.log(data)
        const text =data.choices?.[0]?.message?.content?.trim();
        
        console.log(text);

        const match=text.match(/\d+/);

        return match ? parseInt(match[0], 10): null;
    }

    try{
        let move=await getMoveFromAi();
        return move
        }
        catch(err){
            console.log("AI", err)
        }

}