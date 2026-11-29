class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let total = 1
        let zeroCount = 0

        for(const num of nums){
            if(num === 0){
                zeroCount++
            }
        }

        if(zeroCount > 2){
            total = 0
        } else {
            for(const num of nums){
                if(num === 0){
                    continue
                }
                
                total *= num
            }
        }


        console.log(total)

        for(let [i,v] of Object.entries(nums)){
            if(zeroCount === 1){
                if(v !== 0){
                    nums[i] = 0
                } else {
                    nums[i] = total
                }
            } else if(zeroCount > 1){
                nums[i] = 0
            } else {
                nums[i] = total / v
            }
        }

        return nums
    }
}
