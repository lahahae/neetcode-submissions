class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const set = new Set(nums)
        let max = 0

        for(const num of set){
            if(set.has(num - 1)){
                continue
            }

            let curr = 1

            while(set.has(num + curr)){
                curr++
            }

            if(curr > max) {
                max = curr
            }

        }

        return max
    }
}
