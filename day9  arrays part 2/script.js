// arrays->are the vcarible or datastructure that stores the data in consecutive memory location , index of arrays always starts from zero

let arr=[]
// length-> it return the count total el of an arr
// arr[0]="apple"
// arr[1]="mango"

// arr[3]="kiwi"
// console.log(arr)

// to inser element into arr
// push()->it is used to insert the element from end of an arr
//unshift()-> it is used to insert the element from begning of an arr
let aa=arr.push("apple")
let bb=arr.push("mango")
console.log(arr)
arr.push("watermelon")
let k=arr.unshift("kiwi")
arr.unshift("banana1")
arr.unshift("banana2")
arr.unshift("banana3")
console.log(arr)


// to remove the elemnt from arr
// pop()-> it will remove the elemnt from end of an arr
// shift()-> it will remove the elemt from start of  arr

let abc=arr.pop()
arr.pop()
arr.pop()
arr.pop()
arr.shift()
arr.shift()
arr.shift()
console.log(arr.shift())

console.log(arr)
console.log(abc)
console.log(aa)
console.log(bb)
console.log(k)



let names=["manoj","rahul","kumar","jayesh","mohit","pqqr"]

console.log(names.at(3))

let names2=["divya","monica","sanjeevani","rahul","annam"]

let allStudents=names.concat(names2)
console.log(names)
console.log(allStudents)

//  ['manoj', 'rahul', 'kumar', 'jayesh', 'mohit', 'pqqr', 'divya', 'monica', 'sanjeevani', 'annam',"rahul" ]

console.log(allStudents.indexOf("rahul"))
console.log(allStudents.lastIndexOf("rahul"))
console.log(allStudents.indexOf("monica"))
console.log(allStudents.indexOf("rushi"))

console.log(allStudents.includes("jayesh"))
console.log(allStudents.includes("raj"))

let  animals = ["ant", "bison", "camel", "duck", "elephant","tiger","lion","zebra","cat","dog"];

animals.splice(3,2)
console.log(animals)
let rev=animals.toReversed()
console.log(rev)


let numbers=[1,2,3,4,5,6]
console.log(numbers.toString())
console.log(animals.toString())




