function getPlayerChoice() {
    let playerChoice = prompt("Rock, Paper, or Scissors?");
    let cleanChoice = playerChoice.toLowerCase();
    console.log(`You chose: ${cleanChoice}`);
    return cleanChoice;
}

function getComputerChoice() {
    let computerChoice = Math.floor(Math.random() * 3);
    let finalChoice;
    if (computerChoice === 0) finalChoice = 'rock';
    else if (computerChoice === 1) finalChoice = 'paper';
    else finalChoice = 'scissors'

    console.log(`Computer chose: ${finalChoice}`);
    return finalChoice;
}


function playRound(playerChoice, computerChoice) {
   if (playerChoice === computerChoice){
    return "It's a tie!";
   } else if ((playerChoice === 'rock' && computerChoice === 'scissors') || (playerChoice === 'scissors' && computerChoice === 'paper') || (playerChoice === 'paper' && computerChoice === 'rock') ){
    return "Congrats! You won.";
   } else return "Alas! You lost."
}

function playGame(){
    let playerScore = 0;
    let computerScore = 0;

    for (let i = 0; i < 5; i++){
         const playerSelection = getPlayerChoice();
         const computerSelection = getComputerChoice(); 
         const result = playRound(playerSelection, computerSelection);
         console.log(result);

         if (result.includes("won")) {
            playerScore++;
         } else if (result.includes("lost")) {
            computerScore++;
         }

         console.log(`Score: Player ${playerScore} - ${computerScore} Computer` )
    }

    if (playerScore > computerScore) {
        console.log("Game Over: You won the series!");
    } else if (computerScore > playerScore) {
        console.log("Game Over: The computer won the series!");
    } else {
        console.log("Game Over: It's a draw!");
    }

}

playGame();