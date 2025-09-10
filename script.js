const gridElement = document.getElementById("sudoku-grid");
    const cells = [];

    // Create 9x9 input grid
    for (let i = 0; i < 81; i++) {
      const input = document.createElement("input");
      input.type = "text";
      input.maxLength = 1;

      input.oninput = () => {
        if (!/^[1-9]$/.test(input.value)) {
          input.value = "";
        } else {
          const nextIndex = cells.indexOf(input) + 1;
          if (nextIndex < 81) cells[nextIndex].focus();
        }
      };

      input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && input.value === "") {
          const prevIndex = cells.indexOf(input) - 1;
          if (prevIndex >= 0) cells[prevIndex].focus();
        }
      });

      gridElement.appendChild(input);
      cells.push(input);
    }

    function getBoard() {
      const board = [];
      let allFilled = true;
      for (let i = 0; i < 9; i++) {
        board.push([]);
        for (let j = 0; j < 9; j++) {
          const val = cells[i * 9 + j].value;
          if (!val) allFilled = false;
          board[i].push(val ? parseInt(val) : 0);
        }
      }
      return { board, allFilled };
    }

    function setBoard(board) {
      for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
          cells[i * 9 + j].value = board[i][j] === 0 ? "" : board[i][j];
          cells[i * 9 + j].classList.remove("highlight");
        }
      }
    }

    function isValid(board, row, col, num) {
      for (let i = 0; i < 9; i++) {
        if (board[row][i] === num && i !== col) return false;
        if (board[i][col] === num && i !== row) return false;
      }
      const startRow = Math.floor(row / 3) * 3;
      const startCol = Math.floor(col / 3) * 3;
      for (let i = startRow; i < startRow + 3; i++) {
        for (let j = startCol; j < startCol + 3; j++) {
          if (board[i][j] === num && (i !== row || j !== col)) return false;
        }
      }
      return true;
    }

    function checkInitialValid(board) {
      for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
          if (board[i][j] !== 0) {
            if (!isValid(board, i, j, board[i][j])) {
              cells[i * 9 + j].classList.add("highlight");
              return false;
            }
          }
        }
      }
      return true;
    }

    function solveBoard(board) {
      for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
          if (board[i][j] === 0) {
            for (let num = 1; num <= 9; num++) {
              if (isValid(board, i, j, num)) {
                board[i][j] = num;
                if (solveBoard(board)) return true;
                board[i][j] = 0;
              }
            }
            return false;
          }
        }
      }
      return true;
    }

    function solveSudoku() {
      const { board, allFilled } = getBoard();

      if (!allFilled) {
        alert("⚠️ Please fill all boxes before solving!");
        return;
      }

      if (!checkInitialValid(board)) {
        alert("❌ Invalid Sudoku! Same number appears in row/col/box.");
        return;
      }

      const success = solveBoard(board);
      if (success) {
        setBoard(board);
        alert("🎉 Solved!");
      } else {
        alert("❌ No solution exists!");
      }
    }

    function clearGrid() {
      cells.forEach(cell => {
        cell.value = "";
        cell.classList.remove("highlight");
      });
    }

    function fillRandomNumbers() {
      clearGrid();
      const { board } = getBoard();

      let attempts = 15; // fill ~15 random numbers
      while (attempts > 0) {
        const row = Math.floor(Math.random() * 9);
        const col = Math.floor(Math.random() * 9);
        const num = Math.floor(Math.random() * 9) + 1;

        if (board[row][col] === 0 && isValid(board, row, col, num)) {
          board[row][col] = num;
          cells[row * 9 + col].value = num;
          attempts--;
        }
      }
    }