
/* 
Write a loop that goes from 1 to 100, but stops (using break) when it encounters the first square number (like 4, 9, 16, etc.)
*/

for(let i=2;i<=100; i++){
    let root =Math.sqrt(i);
    let wholeNumber=Number(Math.round(root));
   if(i==wholeNumber*wholeNumber){
    console.log(" the number are ",i);
    break
   }
}