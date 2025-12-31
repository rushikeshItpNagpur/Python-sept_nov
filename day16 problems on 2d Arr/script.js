let mat=[
    ["a","b","c","p"],
    ["d","e","f","q"],
    ["g","h","i","r"],
    ["v","w","x","y"]
]

// for(let i=0;i<=mat.length-1;i++)
// {

//    for(let j=0;j<=mat.length-1;j++)
//    {
//            console.log(mat[j][i])
       
//    }


// }


// for(let i=0;i<=mat.length-1;i++)
// {

//    for(let j=mat.length-1;j>=0;j--)
//    {
//            console.log(mat[j][i])
       
//    }


// }

// let row=mat.length-1
// let col=mat[mat.length-1].length-1

// while(row>=0 && col>=0)
// {
//     console.log(mat[row][col])
//     row--
//     col--
// }
// row=mat.length-1
// col=0

// while(row>=0 && col<=mat[0].length-1)
// {
//     console.log(mat[row][col])
//     row--
//     col++
// }


let str=""


let row=0
let col=0

while(col<=mat[0].length-1)
{
    str=str+mat[row][col]+" "
    col++
}

row=1
col=mat[0].length-1

while(row<=mat.length-1){
str=str+mat[row][col]+" "
    row++
}

row=mat.length-1
col=mat[row].length-2

while(col>=0)
{
    str=str+mat[row][col]+" "
     col--
}

col=0
row=mat.length-2

while(row>=1)
{
         str=str+mat[row][col]+" "
         row--
}

console.log(str)