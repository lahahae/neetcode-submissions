class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
characterReplacement(s, k) {
    const count = new Array(26).fill(0);
    let l = 0, maxf = 0;
    for (let r = 0; r < s.length; r++) {
        const idx = s.charCodeAt(r) - 65;
        maxf = Math.max(maxf, ++count[idx]);
        if (r - l + 1 - maxf > k) {
            count[s.charCodeAt(l) - 65]--;
            l++;
        }
    }
    return s.length - l;
}
}
