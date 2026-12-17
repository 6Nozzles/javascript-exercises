function gamePlay(){
    const input = prompt("What is your choice?");
    const choice = ["rock", "scissors", "paper"];
    const rules = {rock: "scissors", paper: "rock", scissors: "paper"}
    const computer = choice[Math.floor(Math.random() * choice.length)];
    const player = input.toLowerCase();

    
    if(player === computer){
        console.log("it's a tie");
        return "tie"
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
        computerScore++
    }else if(winner === "player"){
        playerScore++
    }
}
if(computerScore > playerScore){
    console.log("computer wins")
}else if(computerScore < playerScore){
    console.log("You win!")
}else{
    console.log("it's a tie")
}