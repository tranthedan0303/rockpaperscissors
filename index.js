// Step 4: Score variables in global scope
let humanScore = 0;
let computerScore = 0;

// Step 2: Get the computer's choice using Math.random — no arrays needed
function getComputerChoice() {
  const r = Math.random();
  if (r < 1 / 3) return "rock";
  if (r < 2 / 3) return "paper";
  return "scissors";
}

// Step 3: Get the human's choice via prompt
function getHumanChoice() {
  return prompt("Enter your choice: rock, paper, or scissors").toLowerCase();
}

// Step 5: Play a single round
function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase(); // case-insensitive

  if (humanChoice === computerChoice) {
    console.log(`It's a tie! You both chose ${humanChoice}.`);
    return;
  }

  if (
    (humanChoice === "rock"     && computerChoice === "scissors") ||
    (humanChoice === "paper"    && computerChoice === "rock")     ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    console.log(`You win! ${capitalize(humanChoice)} beats ${computerChoice}.`);
  } else {
    computerScore++;
    console.log(`You lose! ${capitalize(computerChoice)} beats ${humanChoice}.`);
  }
}

// Helper: capitalize first letter for readable output
function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

// Step 6: Play the full 5-round game
function playGame() {
  humanScore = 0;
  computerScore = 0;

  console.log("=== Rock Paper Scissors — Best of 5 ===\n");

  playRound(getHumanChoice(), getComputerChoice()); // Round 1
  playRound(getHumanChoice(), getComputerChoice()); // Round 2
  playRound(getHumanChoice(), getComputerChoice()); // Round 3
  playRound(getHumanChoice(), getComputerChoice()); // Round 4
  playRound(getHumanChoice(), getComputerChoice()); // Round 5

  console.log("\n=== Final Score ===");
  console.log(`You: ${humanScore}  |  Computer: ${computerScore}`);

  if (humanScore > computerScore) {
    console.log("🎉 You win the game!");
  } else if (computerScore > humanScore) {
    console.log("💻 Computer wins the game!");
  } else {
    console.log("🤝 It's a draw!");
  }
}

playGame();