// Tunggu hingga seluruh konten halaman dimuat sebelum menjalankan skrip
document.addEventListener('DOMContentLoaded', () => {
    // Ambil elemen-elemen dari HTML
    const board = document.getElementById('board');
    const statusDisplay = document.getElementById('status');
    const restartButton = document.getElementById('restartButton');
    const cells = document.querySelectorAll('.cell');

    // Variabel untuk menyimpan status permainan
    let currentPlayer = 'X';
    let boardState = ['', '', '', '', '', '', '', '', ''];
    let gameActive = true;

    // Kombinasi kemenangan yang mungkin
    const winningConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontal
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Vertikal
        [0, 4, 8], [2, 4, 6]             // Diagonal
    ];

    // Fungsi untuk menampilkan status
    const updateStatus = () => {
        if (!gameActive) return;
        statusDisplay.textContent = `Giliran ${currentPlayer}`;
    };

    // Fungsi untuk mengecek pemenang
    const checkWinner = () => {
        let roundWon = false;
        for (let i = 0; i < winningConditions.length; i++) {
            const winCondition = winningConditions[i];
            const a = boardState[winCondition[0]];
            const b = boardState[winCondition[1]];
            const c = boardState[winCondition[2]];

            if (a === '' || b === '' || c === '') {
                continue;
            }
            if (a === b && b === c) {
                roundWon = true;
                break;
            }
        }

        if (roundWon) {
            statusDisplay.textContent = `Pemenangnya ${currentPlayer}!`;
            gameActive = false;
            return;
        }
        
        // Cek jika seri
        if (!boardState.includes('')) {
            statusDisplay.textContent = 'Permainan Seri!';
            gameActive = false;
            return;
        }
    };

    // Fungsi untuk menangani klik pada kotak
    const handleCellClick = (event) => {
        const clickedCell = event.target;
        const clickedCellIndex = parseInt(clickedCell.getAttribute('data-cell-index'));

        // Cek jika kotak sudah diisi atau permainan sudah selesai
        if (boardState[clickedCellIndex] !== '' || !gameActive) {
            return;
        }

        // Update status permainan
        boardState[clickedCellIndex] = currentPlayer;
        clickedCell.textContent = currentPlayer;
        clickedCell.classList.add(currentPlayer.toLowerCase()); // Menambah kelas 'x' atau 'o' untuk styling

        checkWinner();
        
        // Ganti giliran jika permainan masih aktif
        if (gameActive) {
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
            updateStatus();
        }
    };

    // Fungsi untuk mereset permainan
    const handleRestartGame = () => {
        currentPlayer = 'X';
        boardState = ['', '', '', '', '', '', '', '', ''];
        gameActive = true;
        updateStatus();
        cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o');
        });
    };

    // Tambahkan event listener ke setiap elemen
    cells.forEach(cell => cell.addEventListener('click', handleCellClick));
    restartButton.addEventListener('click', handleRestartGame);

    // Inisialisasi status awal
    updateStatus();
});