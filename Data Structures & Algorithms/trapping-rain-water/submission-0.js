class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let l = 0
        let r = height.length - 1
        let total = 0

        while(l < r){
            if(height[l] < height[r]){
                let curr = l
                while(height[curr + 1] < height[l]){
                    total += height[l] - height[curr + 1]
                    curr++
                }
                l = ++curr
            } else {
                let curr = r
                while(height[curr - 1] < height[r]){
                    total += height[r] - height[curr - 1]
                    curr--
                }
                r = --curr
            }
        }

        return total
    }
}
