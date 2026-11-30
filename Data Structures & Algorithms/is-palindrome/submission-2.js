class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let l = 0
        let r = s.length - 1

        while(l < r){
            const regex = /^[a-z0-9]$/i

            while(s[l] && !regex.test(s[l])){
                l++
            }

            while(s[r] && !regex.test(s[r])){
                r--
            }
        console.log(l,r)
            if( l < r && s[l++].toLowerCase() !== s[r--].toLowerCase()){
                return false
            }

        
        }

        return true
    }
}
