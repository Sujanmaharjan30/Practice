// print numbers from 1 to 5
// let number=[];
// for(let i=1;i<=15;i++){
//     if(i%3==0){
//         continue;
//     }
//     console.log("expect multiple of 3:" +i);
// }


// let person=["sujan","sunil","ujjwal","rajesh"];


// for( let i=0;i<person.length;i++){
//     if(person[i][0]=="s"){
//         continue;
//     }
//     console.log(person[i]);
// }

// for(let i=0;i<=20;i+=2){
//     if(i==14){
//         continue;
//     }
//     console.log("the even number:"+i);
// }


let integer=[-1,-2,-3,4,5,9,7,3];
let positive=[];
for(let i=0;i<integer.length;i++){   // ⚡ add let before i
    if(integer[i]>0){
        positive.push(integer[i]);
        continue;
    }
}
if(positive.length>0){
    console.log("the positive number:");
    console.log(positive.join("\n"));
}



// for(let i=1;i<=10;i++){
//     if(i%2==0){
//         console.log(i);
//     }
//     else{
//         continue;
//     }

// }