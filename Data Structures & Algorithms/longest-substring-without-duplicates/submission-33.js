class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let starting = 0
        let result = 0
        const map = new Map()

        for(let i = 0; i < s.length; i++){
            if(map.has(s[i])){
                result = Math.max(i - starting, result)
            // console.log(map.has(s[i]), Math.max(i - starting, result), i, starting, result, "res", i - starting, s[i])
                starting = Math.max(map.get(s[i]) + 1, starting)

                // console.log(starting)
            } 

            map.set(s[i], i)
        }

        // console.log(map)

        return Math.max(s.length - starting, result)
    }
}
