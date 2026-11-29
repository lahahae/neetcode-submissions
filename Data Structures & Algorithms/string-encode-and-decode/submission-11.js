class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        const res = [];
        for (let s of strs) {
            res.push(String(s.length), '#', s);
        }
        return res.join('');
    }


    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const result = []
        for (let i=0; i<str.length; i++){
            let num = ""
            while(str[i] !== "#"){
                num += str[i++]
            }
            let numOfChar = parseInt(num)

            let current = ""
            while(numOfChar-- > 0){
                current += str[i++ +1]
            }

    
            result.push(current)
        }
        
        return result
    }
}
