/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
   const cleaned = s
        .toLowerCase()
        .split("")
        .filter(char => 
            (char >= 'a' && char <= 'z') || 
            (char >= '0' && char <= '9')
        )
        .join("");

    const reversed = cleaned.split("").reverse().join("");
    
    return cleaned === reversed;
};