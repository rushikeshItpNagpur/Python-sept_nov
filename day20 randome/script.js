let abc=Math.floor(Math.random()*1000)
console.log(abc)

function getRandom(min, max) {
  return Math.floor( Math.random() * (max - min) + min)
}


// console.log(getRandom(20,30))

// let arr=[1,2,3,4,5,6]
let pass=""
function makeArrRandome(arr){

    let min=0
    let max=arr.length-1

    
    for(let i=0;i<=arr.length-1;i++)
    {        
            let randome=getRandom(min,max)
           let temp=arr[i]
           arr[i]=arr[randome]
           arr[randome]=temp
          let a=arr.pop()
          arr.unshift(a)

    }

for(let j=1;j<=6;j++){
    if(j%2==0 && !(arr[j]>=0 & arr[j]<=9 ))
    {
    pass=pass+(arr[j].toUpperCase())
    }else{
            pass=pass+arr[j]
    }

}
console.log(pass)
}


let ch=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z",1,2,3,4,5,6,7,8,9]
let otp=[1,2,3,4,5,6,7,8,9,0]
// makeArrRandome(ch)
makeArrRandome(otp)


// 19. There are two arrays with individual values. Write a JavaScript program to compute the sum of each individual index value in the given array.
// Sample array :
// array1 = [1,0,2,3,4];
// array2 = [3,5,6,7,8,13];
// Expected Output :
// [4, 5, 8, 10, 12, 13]

// 20. Write a JavaScript program to find duplicate values in a JavaScript array.

// 21. Write a JavaScript program to flatten a nested (any depth) array. If you pass shallow, the array will only be flattened to a single level.
// Sample Data :
// console.log(flatten([1, [2], [3, [[4]]],[5,6]]));
// [1, 2, 3, 4, 5, 6]
// console.log(flatten([1, [2], [3, [[4]]],[5,6]], true));
// [1, 2, 3, [[4]], 5, 6]

// 22. Write a JavaScript program to compute the union of two arrays.
// Sample Data :
// console.log(union([1, 2, 3], [100, 2, 1, 10]));
// [1, 2, 3, 10, 100]

// 23. Write a JavaScript function to find the difference between two arrays.
// Test Data :
// console.log(difference([1, 2, 3], [100, 2, 1, 10]));
// ["3", "10", "100"]
// console.log(difference([1, 2, 3, 4, 5], [1, [2], [3, [[4]]],[5,6]]));
// ["6"]
// console.log(difference([1, 2, 3], [100, 2, 1, 10]));
// ["3", "10", "100"]

// 24. Write a JavaScript function to remove. 'null', '0', '""', 'false', 'undefined' and 'NaN' values from an array.
// Sample array : [NaN, 0, 15, false, -22, '',undefined, 47, null]
// Expected result : [15, -22, 47]


