let number=[10,55,33,21,77,54,100];
 let max=number[0];
 let min=number[0];
let secondmax=number[0];
let secondmin=number[0];
for(let i=0; i < number.length; i++){
       
    if( number[i] > max) {
        secondmax=max;
        max=  number[i]; 
    }
    else if( number[i] != min ){
        secondmin = min;
        min = number[i];
    
    }
}
 console.log("The greater number is:"+ secondmax);
 console.log("the smallest number is:"+ secondmin);

