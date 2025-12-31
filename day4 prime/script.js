// Write a  program to check whether a number is Prime number 
// or not.
// 1-10,000
// let num=1417985
// let flag=true
// // 2-16
// let end=Math.floor(Math.sqrt(num))
// for(let i=2;i<=end;i++)
// {
//    if(num%i==0)
//    {
//     flag=false
//     console.log(i)
//     break
//    }
// }

// if(flag){
//     console.log("it is a prime number")
// }else{
//     console.log("it is a composite number")
// }




function isPrime(num){

let end=Math.floor(Math.sqrt(num))
let flag=true

for(let i=2;i<=end;i++)
{
   if(num%i==0)
   {
    flag=false
   return flag
   }
}
    return flag

  
}


// for(let i=2;i<=1000000;i++)
// {
//     if(isPrime(i))
//     {
//         console.log(i)
//     }
// }


// Write a  program to find all prime factors of a number.

let num=56
let arr=[]
let i=2
while(num!=1)
{
    if(num%i==0)
    {
        num=num/i
        arr.push(i)
        i=2
    }else{
        i++
    }
}
console.log(arr)



// Write a  program to find all prime factors of a number.	
// Write a  program to check whether a number is Armstrong number or not.

// Write a  program to print all Armstrong numbers between 1 to n.

// Write a  program to check whether a number is Perfect number or not.

// Write a  program to print all Perfect numbers between 1 to n.

// Write a  program to check whether a number is Strong number or not.
// Write a  program to print all Strong numbers between 1 to n.
// Write a  program to print Fibonacci series up to n terms.