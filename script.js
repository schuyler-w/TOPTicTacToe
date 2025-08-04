let gameOver = false;

const Gameboard = (function() {
    const board = ["", "", "", "", "", "", "", "", ""];
    const getBoard = () => board;
    const setCell = (index, marker) => {
        if (board[index] === "") {
            board[index] = marker;
        }
    };

    const reset = () => board.fill("");

    return { getBoard, setCell, reset};

})();

const Player = (name, marker) => {
    return {name, marker}
};

const GameController = (function() {
    const player1 = Player("Player 1", "X");
    const player2 = Player("Player 2", "O");

    let currentPlayer = player1;

    const playRound = (index) => {
        if (gameOver) return;

        const board = Gameboard.getBoard();
        if (board[index] !== "") return;

        Gameboard.setCell(index, currentPlayer.marker);

        const winningCombo = checkWinner();
        if (winningCombo) {
            gameOver = true;
            DisplayController.setMessage(`${currentPlayer.name} wins!`);
            DisplayController.highlightWin(winningCombo);
            return;
        }

        if (!Gameboard.getBoard().includes("")) {
            gameOver = true;
            DisplayController.setMessage("It's a tie!");
            return;
        }

        currentPlayer = currentPlayer === player1 ? player2 : player1;
        DisplayController.setMessage(`${currentPlayer.name}'s turn`);
    };


    const checkWinner = () => {
        const currBoard = Gameboard.getBoard();
        const winConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        return winConditions.find(combo =>
            combo.every(i => currBoard[i] === currentPlayer.marker)
        );
    };

    const restart = () => {
        Gameboard.reset();
        currentPlayer = player1;
        gameOver = false;
        DisplayController.setMessage(`${currentPlayer.name}'s turn`);
        DisplayController.render();
    };


    return { playRound, restart };
})();

const DisplayController = (function() {
    const boardElement = document.querySelector(".board");
    const messageElement = document.querySelector(".message");

    const render = () => {
        boardElement.innerHTML = "";

        Gameboard.getBoard().forEach((cell, i) => {
            const cellDiv = document.createElement("div");
            cellDiv.classList.add("cell");
            cellDiv.textContent = cell;
            cellDiv.addEventListener("click", () => {
                GameController.playRound(i);
                render();
            });
            boardElement.appendChild(cellDiv);
        });
    };

    const setMessage = (msg) => {
        messageElement.textContent = msg;
    };

    const highlightWin = (combo) => {
        combo.forEach(i => {
            boardElement.children[i].classList.add("win");
        });
    };

    return { render, setMessage, highlightWin };
})();

const restartbtn = document.querySelector(".restart");
restartbtn.addEventListener("click", GameController.restart);
DisplayController.render();
DisplayController.setMessage("Player 1's turn");
