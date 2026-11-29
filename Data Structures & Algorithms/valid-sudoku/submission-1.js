class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        for(let i = 0; i < board.length; i++){
            const set = new Set()
            for(let j = 0; j < board.length; j++){
                const node = board[i][j]
                if(node === "."){
                    continue
                }

                if(set.has(node)){
                    return false
                }

                set.add(node)
            }

            const set2 = new Set()
            for(let j = 0; j < board.length; j++){
                const node = board[j][i]
                if(node === "."){
                    continue
                }

                if(set2.has(node)){
                    return false
                }

                set2.add(node)
            }
        }

        for(let i = 0; i < board.length; i += 3){
                //   console.log("start...")
            for(let j = 0; j < board.length; j += 3){
                let x = 2, y = 2
                const set = new Set()
                //  console.log("start", i, j)
                while(x > 0 || y >= 0){
                    console.log(x, y, i + x, j + y, board[i + x][j + y])
                    const node = board[i + x][j + y]

                    if(set.has(node) && node !== "."){
                        return false
                    }

                    set.add(node)

                    if(y === 0 && x > 0){
                        x--
                        y = 2
                    } else {
                        y--
                    }
                }
            }
        }

        return true
    }
}
