

/***

Subtask-1:

Display sum of all the odd numbers from 91 to 129.

 */
/***

Subtask-2:

Display sum of all the even numbers from 51 to 85.

 */

/*programming hero*/
// subtask1
let sum=0;
for(let i=91; i<=129;i++){
    if(i%2!==0){
        sum=sum+i

    }
}
console.log(sum);

// subtask 2

let EvenSum=0;
for(let i=51; i<=85;i++){
    if(i%2==0){
        EvenSum=EvenSum+i

    }
}
console.log(EvenSum);
