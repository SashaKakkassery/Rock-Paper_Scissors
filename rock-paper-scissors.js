let humanScore = 0;
let computerScore = 0;
let higherScorer = ''



function getComputerChoice(){
    let num = Math.random();
    let computer;
    if (num < 0.33){
        computer = "rock";
    }else if(num < 0.66){
        computer = "paper"
    }else{
        computer = "scissor"
    }
    return computer;
}

function playRound(humanChoice, computerChoice){

    if(computerChoice == humanChoice){
        showMessage("It's a tie!");
    }else if(computerChoice == "rock" && humanChoice == "paper"){
        showMessage("You win!");
        humanScore += 1;

    }else if(computerChoice == "rock" && humanChoice == "scissor"){
        showMessage("You lost :(");
        computerScore += 1;

    }else if(computerChoice == "paper" && humanChoice == "scissor"){
        showMessage("You win!");
        humanScore += 1;

    }else if(computerChoice == "paper" && humanChoice == "rock"){
        showMessage("You lost :(");
        computerScore += 1;

    }else if(computerChoice == "scissor" && humanChoice == "paper"){
        showMessage("You lost :(");
        computerScore += 1;

    }else if(computerChoice == "scissor" && humanChoice == "rock"){
        showMessage("You win!");
        humanScore += 1;
    }

    showMessage("Your score: " + humanScore);
    showMessage("Computer score: " + computerScore);

    if(humanScore == 5 || computerScore == 5){
        if (humanScore == 5){
            let higherScorer = "you";
            showWinner(`The winner is ${higherScorer}!!!`);
            return higherScorer;
        }else{
            let higherScorer = "computer";
            showWinner(`The winner is ${higherScorer}!!!`);
            return higherScorer;
        }
        
    }
}


let rockButton = document.createElement("button");
let paperButton = document.createElement("button");
let scissorButton = document.createElement("button");

document.body.appendChild(rockButton);
document.body.appendChild(paperButton);
document.body.appendChild(scissorButton);

rockButton.textContent = "Rock";
paperButton.textContent = "Paper";
scissorButton.textContent = "Scissor";


rockButton.addEventListener("click", function(e){
    playRound("rock", getComputerChoice());
})

paperButton.addEventListener("click", function(e){
    playRound("paper", getComputerChoice());
})

scissorButton.addEventListener("click", function(e){
    playRound("scissor", getComputerChoice());
})



let results = document.createElement("div");
document.body.appendChild(results);

let win = document.createElement("div");
document.body.appendChild(win);


function showMessage(message){
    let output = document.createElement("p");
    output.textContent = message;
    results.appendChild(output);
}

function showWinner(person){
    let winner = document.createElement("p");
    winner.textContent = person;
    win.appendChild(winner);

}


