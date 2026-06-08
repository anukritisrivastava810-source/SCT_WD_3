const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

const pvpBtn = document.getElementById("pvpBtn");
const cpuBtn = document.getElementById("cpuBtn");

let board = [
    "", "", "",
    "", "", "",
    "", "", ""
];

let currentPlayer = "X";
let gameActive = true;
let gameMode = "pvp";

const winPatterns = [

    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]

];

// MODE SWITCH

pvpBtn.addEventListener("click", () => {

    gameMode = "pvp";

    pvpBtn.classList.add("active");
    cpuBtn.classList.remove("active");

    resetGame();
});

cpuBtn.addEventListener("click", () => {

    gameMode = "cpu";

    cpuBtn.classList.add("active");
    pvpBtn.classList.remove("active");

    resetGame();
});

// CELL CLICK

function handleCellClick() {

    const index = this.dataset.index;

    if(board[index] !== "" || !gameActive){
        return;
    }

    board[index] = currentPlayer;
    this.textContent = currentPlayer;

    if(checkWinner()) return;

    if(gameMode === "cpu"){

        currentPlayer = "O";

        statusText.textContent =
            "Computer Thinking...";

        setTimeout(() => {
            computerMove();
        }, 500);

        return;
    }

    currentPlayer =
        currentPlayer === "X" ? "O" : "X";

    statusText.textContent =
        `Player ${currentPlayer}'s Turn`;
}

// COMPUTER MOVE

function computerMove() {

    if(!gameActive) return;

    let emptyCells = [];

    board.forEach((cell,index) => {

        if(cell === ""){
            emptyCells.push(index);
        }

    });

    if(emptyCells.length === 0){
        return;
    }

    const randomIndex =
        emptyCells[
            Math.floor(
                Math.random()*emptyCells.length
            )
        ];

    board[randomIndex] = "O";

    cells[randomIndex].textContent = "O";

    if(checkWinner()) return;

    currentPlayer = "X";

    statusText.textContent =
        "Player X's Turn";
}

// WIN CHECK

function checkWinner(){

    for(let pattern of winPatterns){

        const [a,b,c] = pattern;

        if(
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ){

            cells[a].classList.add("winner");
            cells[b].classList.add("winner");
            cells[c].classList.add("winner");

            if(gameMode === "cpu"){

                if(board[a] === "X"){
                    statusText.textContent =
                        "You Win! 🎉";
                }
                else{
                    statusText.textContent =
                        "Computer Wins 🤖";
                }

            }else{

                statusText.textContent =
                    `Player ${board[a]} Wins! 🎉`;
            }

            gameActive = false;

            return true;
        }
    }

    if(!board.includes("")){

        statusText.textContent =
            "It's a Draw!";

        gameActive = false;

        return true;
    }

    return false;
}

// RESET

function resetGame(){

    board = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];

    currentPlayer = "X";
    gameActive = true;

    statusText.textContent =
        "Player X's Turn";

    cells.forEach(cell => {

        cell.textContent = "";
        cell.classList.remove("winner");

    });
}

// EVENTS

cells.forEach(cell => {
    cell.addEventListener(
        "click",
        handleCellClick
    );
});

resetBtn.addEventListener(
    "click",
    resetGame
);