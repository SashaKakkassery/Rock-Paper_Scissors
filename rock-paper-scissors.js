
function playGame(rounds){
    let humanScore = 0;
    let computerScore = 0;

    for(i = 1; i <= rounds; i++){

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


        function getHumanChoice(){
            let human = prompt("Rock, paper, scissors shoot!").toLowerCase();
            return human;
        }

        let computerChoice = getComputerChoice();
        let humanChoice = getHumanChoice();

        function playRound(humanChoice, computerChoice){
            if(computerChoice == humanChoice){
                console.log("It's a tie!");
            }else if(computerChoice == "rock" && humanChoice == "paper"){
                console.log("You win!");
                humanScore += 1;

            }else if(computerChoice == "rock" && humanChoice == "scissor"){
                console.log("You lost :(");
                computerScore += 1;

            }else if(computerChoice == "paper" && humanChoice == "scissor"){
                console.log("You win!");
                humanScore += 1;

            }else if(computerChoice == "paper" && humanChoice == "rock"){
                console.log("You lost :(");
                computerScore += 1;

            }else if(computerChoice == "scissor" && humanChoice == "paper"){
                console.log("You lost :(");
                computerScore += 1;

            }else if(computerChoice == "scissor" && humanChoice == "rock"){
                console.log("You win!");
                humanScore += 1;
            }
        }

        playRound(humanChoice, computerChoice);
        console.log("Your score: " + humanScore)
        console.log("Computer score: " + computerScore)
            }
        }

playGame(5);