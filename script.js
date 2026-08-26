let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const userScorePara =
  document.querySelector("#user-score");

const compScorePara =
  document.querySelector("#comp-score");

const resetBtn =
  document.querySelector("#reset-btn");


// ======================================
// COMPUTER CHOICE
// ======================================

const genCompChoice = () => {

  const options = [
    "rock",
    "paper",
    "scissors"
  ];

  const randIdx =
    Math.floor(
      Math.random() * options.length
    );

  return options[randIdx];
};


// ======================================
// UPDATE MESSAGE
// ======================================

const updateMessage = (
  text,
  type
) => {

  msg.innerText = text;

  msg.classList.remove(
    "win",
    "lose",
    "draw"
  );

  msg.classList.add(type);

  // Restart animation
  msg.classList.remove("animate");

  void msg.offsetWidth;

  msg.classList.add("animate");
};


// ======================================
// DRAW
// ======================================

const drawGame = () => {

  updateMessage(
    "GAME DRAW • PLAY AGAIN",
    "draw"
  );
};


// ======================================
// WINNER
// ======================================

const showWinner = (
  userWin,
  userChoice,
  compChoice
) => {

  if (userWin) {

    userScore++;

    userScorePara.innerText =
      userScore;

    updateMessage(
      `YOU WIN • ${userChoice.toUpperCase()} BEATS ${compChoice.toUpperCase()}`,
      "win"
    );

  } else {

    compScore++;

    compScorePara.innerText =
      compScore;

    updateMessage(
      `YOU LOSE • ${compChoice.toUpperCase()} BEATS ${userChoice.toUpperCase()}`,
      "lose"
    );
  }
};


// ======================================
// PLAY GAME
// ======================================

const playGame = (userChoice) => {

  const compChoice =
    genCompChoice();


  // DRAW
  if (
    userChoice === compChoice
  ) {

    drawGame();

    return;
  }


  let userWin = true;


  // ROCK
  if (
    userChoice === "rock"
  ) {

    userWin =
      compChoice === "paper"
        ? false
        : true;
  }


  // PAPER
  else if (
    userChoice === "paper"
  ) {

    userWin =
      compChoice === "scissors"
        ? false
        : true;
  }


  // SCISSORS
  else {

    userWin =
      compChoice === "rock"
        ? false
        : true;
  }


  showWinner(
    userWin,
    userChoice,
    compChoice
  );
};


// ======================================
// CHOICE CLICK
// ======================================

choices.forEach(
  (choice) => {

    choice.addEventListener(
      "click",
      () => {

        const userChoice =
          choice.getAttribute("id");

        playGame(userChoice);
      }
    );
  }
);


// ======================================
// RESET GAME
// ======================================

resetBtn.addEventListener(
  "click",
  () => {

    userScore = 0;
    compScore = 0;

    userScorePara.innerText = "0";
    compScorePara.innerText = "0";

    updateMessage(
      "PLAY YOUR MOVE",
      "draw"
    );
  }
);