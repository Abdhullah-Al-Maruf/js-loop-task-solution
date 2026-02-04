

/***

Subtask-1:

Display sum of all the odd numbers from 81 to 131.

 */
/***

Subtask-2:

Display sum of all the even numbers from 206 to 311.

 */

/*programming hero*/

let i=81;
let sum=0;
while(i<=131){
    if(i%2 !==0){
       sum=sum+i;
    }
    i++
}
console.log("sum is:",sum);
console.log("<------------------------------->");

let j=206;
let add=0;
while(j<=311){
    if(j%2 !==0){
     add=add+j;  
    }
    j++
}
console.log("second sum is",add);
console.log("<------------------------------->");