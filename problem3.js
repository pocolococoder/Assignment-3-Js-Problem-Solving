/** Problem -03 ( Medicine Planner ) */

var lastDay = 6 ;

//write your code here

for(var dayNum = 1; dayNum <= lastDay; dayNum++){

    if(dayNum % 3 === 0){

        console.log(dayNum, '-', 'medicine');
    }

    else {
     console.log(dayNum, '-', 'rest');
}
    
}
