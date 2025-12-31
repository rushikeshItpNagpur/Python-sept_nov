// object literal

let obj={
    fname:"xyz",
    age:56,
    mobile:48484,
    email:"abcd@gmail.com",
    prinkaro(){
        console.log(this)
        console.log(`name ofthe student is ${this.fname} age of then studemt is ${this.age} mobile of the studemt is ${this.mobile} email ofthe student is ${this.email}`)
    }

}
console.log(obj.name)
obj.prinkaro()
console.log(obj)    
// object using classes
// class -> class is a tamplate used to bind data members and its associated member function they acts as an blueprint to an object

console.log(this)

class cars{
  constructor(name,model,color,fuel){
    this.name=name
    this.model=model
    this.color=color
    this.fuel=fuel    

  }
  printkaro(){
   console.log(` name of the car is ${this.name}
    car model is ${this.model} color of car is ${this.color} fuel type is ${this.fuel}`)
  }

}


let car1= new cars("swift","vxi","black","petrol")
let car2= new cars("comet","top","blue","EV")

console.log(car1)
console.log(car2)
car1.printkaro()
car2.printkaro()




class Calculator{
   constructor(a,b){
    this.a=a
    this.b=b

   }

   add(){
    return this.a+this.b
   }
   dosa(){
     return "your bill is "+ (80*this.q) 
   }
}

let value= new Calculator(5,10)
console.log(value.add())

// res menu