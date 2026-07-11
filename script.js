/*function getPlayerChoice() {
    let playerChoice = prompt("Rock, Paper, or Scissors?");
    let cleanChoice = playerChoice.toLowerCase();
    console.log(`You chose: ${cleanChoice}`);
    return cleanChoice;
}*/

function getComputerChoice() {
    let computerChoice = Math.floor(Math.random() * 3);
    let finalChoice;
    if (computerChoice === 0) finalChoice = 'rock';
    else if (computerChoice === 1) finalChoice = 'paper';
    else finalChoice = 'scissors'

    return finalChoice;
}


function playRound(playerChoice, computerChoice) {
   if (playerChoice === computerChoice){
    return "It's a tie!";
   } else if ((playerChoice === 'rock' && computerChoice === 'scissors') || (playerChoice === 'scissors' && computerChoice === 'paper') || (playerChoice === 'paper' && computerChoice === 'rock') ){
    return "Congrats! You won.";
   } else return "Alas! You lost."
}

const buttons = document.querySelectorAll('.gamePicks');
const resultsDiv = document.getElementById('results');

let playerScore = 0;
let computerScore = 0;

buttons.forEach(button =>{
    button.addEventListener('click', () =>{
        const playerSelection = button.id;
        const computerSelection = getComputerChoice();
        const result = playRound(playerSelection, computerSelection);
        const scoreDiv = document.getElementById('score');

        if (result.includes("won")) {
            playerScore++;
        } else if (result.includes("lost")) {
            computerScore++;
        }
        
        resultsDiv.innerHTML = `<p>You: ${playerSelection} | Computer: ${computerSelection}</p><p>${result}</p>`;
        scoreDiv.innerHTML = `<h3><b>Score: ${playerScore} - ${computerScore}</b></h3>`;

        if (playerScore === 5 || computerScore === 5) {
            const winner = playerScore === 5 ? "You win the series!" : "Computer wins the series!";
            resultsDiv.innerHTML += `<p>${winner}</p>`;
            buttons.forEach(b => b.disabled = true);
        };
    });
});

/*function playGame(){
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
*/