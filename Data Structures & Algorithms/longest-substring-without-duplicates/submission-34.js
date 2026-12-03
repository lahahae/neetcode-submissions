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
                starting = Math.max(map.get(s[i]) + 1, starting)
            } 

            map.set(s[i], i)
        }

        return Math.max(s.length - starting, result)
    }
}
