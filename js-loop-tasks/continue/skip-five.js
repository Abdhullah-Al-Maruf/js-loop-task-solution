/*
display odd number from 55 to 85 and skip the numbers divisible by 5.
*/
for(let i =55; i<=85;i++){
    if(i%2 !==0){
        let oddNumber=i;
            if(oddNumber%5 ==0){
            console.log("numbers divisible by 5 are skiped");
            continue
        }else{
            console.log(oddNumber);
        }
    }
}