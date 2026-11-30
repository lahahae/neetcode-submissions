class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums.sort((a,b) => a -b)
        const result = new Set()
        console.log(nums)
        for(let i = 0; i < nums.length - 2; i++){
            const requiredSum = -nums[i]

            let l = i+1
            let r = nums.length - 1

            while(l < r){
                const sum = nums[l] + nums[r]

                if(sum > requiredSum){
                    r--
                } else if(sum < requiredSum){
                    l++
                } else {
                    result.add([nums[i], nums[l], nums[r]].join(","))
                    l++
                    r--
                    continue
                }
            }
        }

        return Array.from(result).map((str) => str.split(",").map(str => parseInt(str)))
    }
}
