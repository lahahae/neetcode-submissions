class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = {}

        for(const num of nums){
            map[num] = (map[num] || 0) + 1
        }

        const array = Array.from({length: nums.length + 1}, () => [])

        for(const [k, v] of Object.entries(map)){
            array[v].push(k)
        }

        console.log(array)

        const result = []
        for(let i = array.length - 1; i > 0; i--){
            for(let j = 0; j < array[i].length; j++){
                result.push(array[i][j])

                if(result.length >= k){
                    return result
                }
            }
        }
    }

}
