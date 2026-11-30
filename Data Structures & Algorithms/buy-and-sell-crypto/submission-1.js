class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let lowestIndex = 0
        let total = 0

        while(prices[lowestIndex] >= prices[lowestIndex + 1]){
            lowestIndex++
        }

        let curr = lowestIndex + 1

        while(curr < prices.length){
            if(prices[curr] > prices[lowestIndex]){
                total = Math.max(total, prices[curr] - prices[lowestIndex])
            } else {
                lowestIndex = curr
            }
            curr++
        }

        return total
    }
}


// 7 3 5 1 3 6 9 4