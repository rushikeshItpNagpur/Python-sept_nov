// 1 dimension
let arr=[5,6,4,7,8,9,5,1]

//2 dimension
//              0             1            2
let arr2=[["a","b","c"],["d","e","f"],["g","h","i"]] 
//          0   1   2     0   1   2     0   1   2
//3 d arr x

let arr3=[[["a","b"],["c","d"]],[["e","f"],["g","h"]]]


console.log(arr2[0][1])
console.log(arr2[1][2])

let mat=[
          ["a","b","c","p","@"],
          ["d","e","f","q","#","-"],
          ["g","h","i","r","$","+","*"],
          ["s","t","u","v","%","&"]
    ] 

// for(let i=0;i<=mat.length-1;i++)
//    {

//       for(let j=0;j<=mat[i].length-1;j++)
//       {
//              console.log(mat[i][j])
//       }

   
//    }


   for(let i=0;i<=mat.length-1;i++)
   {

      for(let j=mat[i].length-1;j>=0;j--)
      {
             console.log(mat[i][j])
      }

   
   }

