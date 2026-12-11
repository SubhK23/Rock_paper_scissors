let rounds = parseInt(prompt("Enter the number of rounds you want to play for"));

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

function getHumanChoice(){
    let humanChoice = parseInt(prompt("Type in 1 for Rock, 2 for Paper and 3 for Scissors\n"));
    if(humanChoice === 1){
        return "ROCK";
    }
    if(humanChoice === 2){
        return "PAPER";
    }
    if(humanChoice === 3){
        return "SCISSORS";
    }
}
let humanScore = 0;
let computerScore = 0;



function playRound(humanChoice, computerChoice){
    if(humanChoice === "ROCK"){
        if(computerChoice === "ROCK"){
            console.log("Draw!\n");
        }else if(computerChoice === "PAPER"){
            console.log("Computer Wins!\n");
            computerScore += 1;
        }else if(computerChoice === "SCISSORS"){
            console.log("Human Wins!\n");
            humanScore +=1;
        }
    }
    else if(humanChoice === "PAPER"){
        if(computerChoice === "ROCK"){
            console.log("Human Wins!\n");
            humanScore += 1;
        }else if(computerChoice === "PAPER"){
            console.log("Draw!\n");
        }else if(computerChoice === "SCISSORS"){
            console.log("Computer Wins!\n");
            computerScore +=1;
        }
    }
    else if(humanChoice === "SCISSORS"){
        if(computerChoice === "ROCK"){
            console.log("Computer Wins!\n");
            computerScore += 1;
        }else if(computerChoice === "PAPER"){
            console.log("Human Wins!\n");
            humanScore += 1;
        }else if(computerChoice === "SCISSORS"){
            console.log("Draw!\n");
        }
    }
}

for(let i = 0; i<rounds; i++){
    playRound(getHumanChoice(), getComputerChoice() );
}
if(humanScore > computerScore){
    console.log("Human Wins Overall!\n");
}else if(humanScore < computerScore){
    console.log("Computer Wins Overall!\n");
}else{
    console.log("Draw Overall!\n");
}

