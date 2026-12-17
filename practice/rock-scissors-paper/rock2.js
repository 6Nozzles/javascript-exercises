function gamePlay(){
    const choice = ["rock", "scissors", "paper"];
    const rules = {
        rock: "scissors",
        paper: "rock",
        scissors: "paper"
    }

    const input = prompt("What is you choice?");
    const computer = choice[Math.floor(Math.random() * choice.length)];
    const player = input.toLowerCase();

    if(player === computer){
        console.log("It's a tie");
        return "tie"
    }else if(rules[player] === computer){
        console.log(`${player} beats ${computer}`);
        return "player";
    }else{
        console.log(`${computer} beats ${player}`);
        return "computer"
    }
}

let computerScore = 0;
let playerScore = 0;
for(let i = 0; i < 5; i++){
    const winner = gamePlay();
    if(!winner) break;
if(winner ===  "player"){
    playerScore++;
}else if(winner === "computer"){
    computerScore++;
}
}
console.log(`the Score is: player: ${playerScore} | computer: ${computerScore}`);
if(computerScore < playerScore){
    console.log("You win")
}else if(computerScore > playerScore){
    console.log("You lose")
}else{
    console.log("It's a tie")
}