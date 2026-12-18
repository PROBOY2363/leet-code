/**
 * @param {number} num
 * @return {number}
 */
var addDigits = function(num) {
while(num > 9){
    let a=num.toString().split('').map(Number)
    num=a.reduce((x,y)=>x+y,0)
}
return num
};