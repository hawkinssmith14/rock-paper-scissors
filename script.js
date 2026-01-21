//Create a function getComputerChoice() that outputs the computer's choice
//Assign a constant humanSelection that stores the output from the getHumanChoice() function
//Create a function getHumanChoice() that outputs the human's choice 
//Assign a constant computerSelection that stores the output from the getComputerChoice() function
//Assign variables humanScore to store the player's score 
//Assign variable computerScore to store the computer's score
//Create a function playRound() that takes both the constants humanSelection and computerSelection as inputs and outputs who won
//Increment the score of the winning player

//We need to run the playGame() function only once 
//The playGame() function should run 5 rounds of the game, running getComputerChoice() and getHumanChoice() once each round.

// Score tracking (accessible to all functions)
let humanScore = 0;
let computerScore = 0;
let roundNumber = 0;

// Get computer's choice
function getComputerChoice() {
    let randomNumber = Math.random();
    if (randomNumber <= 0.33) {
        return "rock";
    } else if (randomNumber > 0.33 && randomNumber <= 0.66) {
        return "paper";
    } else {
        return "scissors";
    }
}

// Play a round of the game
function playRound(humanChoice, computerChoice) {
    roundNumber++;
    console.log(`\n--- Round ${roundNumber} ---`);
    console.log(`You chose: ${humanChoice}`);
    console.log(`Computer chose: ${computerChoice}`);
    
    if (humanChoice === computerChoice) {
        console.log("Draw, go again!");
    } else if (humanChoice === "rock" && computerChoice === "scissors" ||
        humanChoice === "paper" && computerChoice === "rock" ||
        humanChoice === "scissors" && computerChoice === "paper") {
        console.log("Nice, you won!");
        humanScore++;
    } else {
        console.log("You lose!");
        computerScore++;
    }
    
    console.log(`Score - Computer: ${computerScore}, You: ${humanScore}`);
}

// create variables for each of the buttons
const btnScissors = document.querySelector(".btn-scissors");
const btnPaper = document.querySelector(".btn-paper");
const btnRock = document.querySelector(".btn-rock");

// add event listeners to each of the buttons
btnRock.addEventListener("click", () => {
    const humanChoice = "rock";
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
});

btnPaper.addEventListener("click", () => {
    const humanChoice = "paper";
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
});

btnScissors.addEventListener("click", () => {
    const humanChoice = "scissors";
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
});
