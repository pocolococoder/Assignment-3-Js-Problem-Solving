/** Problem 06 :  (Current Salary )  */
var experience = 40;

var startingSalary = 30000;

//write your code here

var currentSalary = startingSalary * (1.05 ** experience);
console.log(currentSalary.toFixed(2));