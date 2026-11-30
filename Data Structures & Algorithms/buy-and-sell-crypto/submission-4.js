class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let lowest = prices[0]
        let total = 0

        for(const price of prices){
            if(price > lowest){
                total = Math.max(total, price - lowest)
            } else {
                lowest = price
            }
        }

        return total
    }
}