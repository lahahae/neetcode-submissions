class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const set = new Set(nums)
        const potential = []
        let max = 0

        for(const num of Array.from(set)){
            if(set.has(num - 1)){
                continue
            }

            potential.push(num)
        }
        for(const key of potential){
            let curr = 1

            while(set.has(key + curr)){
                curr++
            }

            if(curr > max) {
                max = curr
            }
        }

        return max
    }
}
