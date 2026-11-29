class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = {}
        for(const str of strs){
            const pattern = new Array(26).fill(0)
            for(const char of str){
                pattern[char.charCodeAt(0) - "a".charCodeAt(0)]++
            }

            const key = pattern.join(",")

            if(map[key]){
                map[key].push(str)
            } else {
                map[key] = [str]
            }
        }

        return Object.values(map)
    }
}
