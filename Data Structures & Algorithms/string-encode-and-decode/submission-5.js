class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) { 
        let txt = ""
        for(const str of strs){
            txt += str.length + "#" + str
        }

        return txt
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
            console.log(numOfChar)

            let current = ""
            while(numOfChar-- > 0){
                console.log(str[i +1])
                current += str[i++ +1]
            }

    
            result.push(current)
        }
        
        return result
    }
}
