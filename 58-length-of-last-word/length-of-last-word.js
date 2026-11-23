/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function(s) {
     let sx=s.trim()
       let sa=sx.split(' ')
      let sb=sa.at(-1)
   return sb.length
};