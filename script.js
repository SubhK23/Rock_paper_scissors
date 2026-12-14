

function getRandomNumber(max){
    return Math.floor(Math.random() * max);
}


function getComputerChoice(){
    let choice = getRandomNumber(3);
    if(choice === 0){
        return "ROCK";
    }
    if(choice === 1){
        return "PAPER";
    }
    if(choice === 2){
        return "SCISSORS";
    }
}

// function getHumanChoice(){
//     let humanChoice = parseInt(prompt("Type in 1 for Rock, 2 for Paper and 3 for Scissors\n"));
//     if(humanChoice === 1){
//         return "ROCK";
//     }
//     if(humanChoice === 2){
//         return "PAPER";
//     }
//     if(humanChoice === 3){
//         return "SCISSORS";
//     }
// }
let humanScore = 0;
let computerScore = 0;
let gameOver = false;

const rockButton = document.querySelector("#rock");
const paperButton = document.querySelector("#paper");
const scissorsButton = document.querySelector("#scissors");
const results = document.querySelector("#results");




function playRound(humanChoice, computerChoice){

    if(gameOver){
        return;
    }
    
    if(humanChoice === "ROCK"){
        if(computerChoice === "ROCK"){
            results.textContent = `Draw!\nhumanScore = ${humanScore} || computerScore = ${computerScore}\n`;

        }else if(computerChoice === "PAPER"){
            computerScore += 1;
            results.textContent = `Computer Wins!\nhumanScore = ${humanScore} || computerScore = ${computerScore}\n`;
        }else if(computerChoice === "SCISSORS"){
            humanScore += 1;
            results.textContent = `Human Win!s\nhumanScore = ${humanScore} || computerScore = ${computerScore}\n` ;
        }
    }
    else if(humanChoice === "PAPER"){
        if(computerChoice === "ROCK"){
            humanScore += 1;
            results.textContent = `Human Win!s\nhumanScore = ${humanScore} || computerScore = ${computerScore}\n` ;
        }else if(computerChoice === "PAPER"){
            results.textContent = `Draw!\nhumanScore = ${humanScore} || computerScore = ${computerScore}\n`;
        }else if(computerChoice === "SCISSORS"){
            computerScore += 1;
            results.textContent = `Computer Wins!\nhumanScore = ${humanScore} || computerScore = ${computerScore}\n`;
        }
    }
    else if(humanChoice === "SCISSORS"){
        if(computerChoice === "ROCK"){
            computerScore += 1;
            results.textContent = `Computer Wins!\nhumanScore = ${humanScore} || computerScore = ${computerScore}\n`;
        }else if(computerChoice === "PAPER"){
            humanScore += 1;
            results.textContent = `Human Win!s\nhumanScore = ${humanScore} || computerScore = ${computerScore}\n` ;
            
            
        }else if(computerChoice === "SCISSORS"){
            results.textContent = `Draw!\nhumanScore = ${humanScore} || computerScore = ${computerScore}\n`;
        }
    }

    if((humanScore === 5) || (computerScore === 5)){
        gameOver = true;
        rockButton.disabled = true;
        paperButton.disabled = true;
        scissorsButton.disabled = true;
        if(humanScore > computerScore){
            results.textContent = `Human Wins Overall!\nFinalHumanScore = ${humanScore} || FinalComputerScore = ${computerScore}\n`;
        }else if(humanScore < computerScore){
            results.textContent = `Computer Wins Overall!\nFinalHumanScore = ${humanScore} || FinalComputerScore = ${computerScore}\n`;
        }else{
            results.textContent = `Draw Overall!\nFinalHumanScore = ${humanScore} || FinalComputerScore = ${computerScore}\n`;
        }

    }
    
}





rockButton.addEventListener("click", function(){
    playRound("ROCK", getComputerChoice());
});
paperButton.addEventListener("click", function(){
    playRound("PAPER", getComputerChoice());
});
scissorsButton.addEventListener("click", function(){
    playRound("SCISSORS", getComputerChoice());
});


