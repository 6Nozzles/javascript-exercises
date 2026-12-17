function gamePlay(){
     const input = prompt("enter you choice");
    const choices = ["rock", "scissors", "paper"];
    const computer = choices[Math.floor(Math.random() * choices.length)];
    const rules = {
        rock: "scissors",
        paper: "rock",
        scissors: "paper",
    };
   
    const player = input.toLowerCase();

    

    if(computer === player){
        console.log("It's a tie");
        return "tie";
    }else if(rules[player] === computer){
        console.log(`${player} beats ${computer}, you win!`);
        return "player";
    }else{
        console.log(`${computer} beats ${player}, you lose!`);
        return "computer"
    }
}
let computerScore = 0;
let playerScore = 0;
for(let i = 0; i < 5; i++){
    const winner = gamePlay();
    if(winner === "computer"){
        computerScore++;
    }else if(winner === "player"){
        playerScore++
    }
}
if(computerScore < playerScore){
    console.log("You win!")
}else if(computerScore > playerScore){
    console.log("You lose!")
}else{
    console.log("It's a tie")
}


