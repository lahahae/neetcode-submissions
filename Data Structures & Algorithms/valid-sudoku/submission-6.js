class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const row = new Array(9).fill(0)
        const col = new Array(9).fill(0)
        const square = new Array(9).fill(0)

        for(let i = 0; i < board.length; i++){
            for(let j = 0; j < board.length; j++){
                if (board[i][j] === '.') continue;

                const currentSquare = Math.floor(i/3) * 3 + Math.floor(j/3)
                const value = 1 << (board[i][j] - 1)

                if(
                    row[i] & value ||
                    col[j] & value ||
                    square[currentSquare] & value
                ){
                    return false
                }

                row[i] |= value
                col[j] |= value
                square[currentSquare] |= value
            }
        }
        return true
    }
}
