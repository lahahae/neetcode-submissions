class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let l = 0
        let r = heights.length - 1
        let max = 0

        while(l < r){
            let curr = 0
            if(heights[l] < heights[r]){
                curr = heights[l] * (r - l)
                l++
            } else {
                curr = heights[r] * (r - l)
                r--
            } 

            if(curr > max){
                max = curr
            }
        }

        return max
    }
}
