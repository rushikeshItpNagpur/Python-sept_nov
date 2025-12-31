


function calDig(num){

    let digCount=0
     
    while(num!=0)
    {  
        digCount++

       num=Math.floor(num/10)

    }

     return digCount

}


function isArmstrong(num){
    let orig=num
  let pow=calDig(num)
  let sum=0
//   1234
while(num!=0){
  let ld=num%10
  sum=sum+(ld**pow)
  num=Math.floor(num/10)
}
 if(orig==sum)
   {
    console.log(`${orig} is a armstring number`)
   }else{
    console.log(`${orig} is not an armstrong number`);
    
   }
}
isArmstrong(8209)


// Write a  program to check whether a number is Perfect number or not.

// Write a  program to print all Perfect numbers between 1 to n.

// Write a  program to check whether a number is Strong number or not.
// Write a  program to print all Strong numbers between 1 to n.
// Write a  program to print Fibonacci series up to n terms.