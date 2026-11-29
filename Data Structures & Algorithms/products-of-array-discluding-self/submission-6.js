class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const prefix = new Array(nums.length).fill(1)
        const postfix = new Array(nums.length).fill(1)
        const result = []

        for(let i = 1; i < nums.length; i++){
            prefix[i] = nums[i - 1] * prefix[i - 1]
        }

        for(let j = nums.length - 2; j >= 0; j--){
            postfix[j] = nums[j + 1] * postfix[j + 1]
        }

        for(let i = 0; i < nums.length; i++){
            result.push(prefix[i] * postfix[i])
        }

        return result
    }
}

// [1, 2, 6, 24, 120, ...]
