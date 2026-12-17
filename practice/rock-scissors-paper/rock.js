function playGame(){
const choice = ["rock", "scissors", "paper"];
const rules = {
    rock: "scissors",
    scissors: "paper",
    paper: "rock"
}

const input = prompt("enter rock, scissors, paper");
const computer = choice[Math.floor(Math.random() * choice.length)];
const player = input.toLowerCase();
if(!input) return null;

if(player === computer){
    console.log("it's a tie");
    return "tie";
}
else if(rules[player] === computer){
    console.log(`${player} beats ${computer} you win!`);
    return "player";
}else{
    console.log(`${computer} beats ${player} you lose!`);
    return "computer";
}}

let playerScore = 0;
let computerScore = 0;

for(let i = 0; i < 5; i++){
    const winner = playGame();
    if(!winner) break;

    if(winner === "player"){
        playerScore++;
    }else if(winner === "computer"){
        computerScore++
    }
}
console.log(`Final score: Player: ${playerScore} | Computer: ${computerScore}`)

if(computerScore > playerScore){
    console.log("you Lose")
}else if(computerScore < playerScore){
    console.log("you win")
}else{
    console.log("it's a tie")
}
