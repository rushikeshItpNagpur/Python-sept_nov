// let arr=[
//     ["a","b","c","d","e","1","2"],
//     ["f",'g',"h","i","j","3","4"],
//     ["k","l","m","n","o","5","6"],
//     ["p","q","r","s","t","7","8"],
//     ["u","v","w","x","y","9","10"],
//     ["A","B","C","D","E","F","G"],
//     ["H","I","J","K","L","M","N"],

// ]


let arr=[
    ["a","b","b"],
    ["a","b","1"],
    ["a","2","b"]
]
let row_start=0
let row_end=Math.floor((arr.length-1)/2)

let col_start=Math.floor((arr[0].length-1)/2)
let col_end=arr[Math.floor((arr.length-1)/2)].length-1

while(row_start<=row_end && col_start<=col_end)
{   
    console.log(arr[row_start][col_start])
    row_start++
    col_start++
}

row_start=Math.floor((arr.length-1)/2)
row_end=arr.length-1

col_start=arr[Math.floor((arr.length-1)/2)].length-1
col_end=Math.floor((arr[arr.length-1].length-1)/2)

while(row_start<=row_end && col_start>=col_end)
{   
    console.log(arr[row_start][col_start])
    row_start++
    col_start--
}

