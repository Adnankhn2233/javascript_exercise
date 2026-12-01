// // import { get } from "node:http";

import { log } from "node:console";

// // function getchai (kind : string | number) {
// //     if (typeof kind === "string")
// //     {
// //         return `Making ${kind} chai...`;
// //     }
// //     return `chai oder: ${kind}`;

// // }

// // console.log(getchai("kashmiri"))
// // console.log(getchai(2))


// // function orderchai (size : "small" | "large" | "medium" | number){
    
// //     if(size === "small")
// //     {
// //         return `small cutting chai`
// //     }
// //     if (size === 'medium' || size === 'large')
// //     {
// //         return `make extra chai`
// //     }
// //     return `chai order ${size }`
// // }

// function object1 (text : string | string[]){

//     if(typeof text === "string")
//     {
//         console.log(`This is the string type of the text ${text}`)
//     }

//     else if( Array.isArray(text))// this is the best one method because the typeof method have null is also the object  
//     {
//         for (const s of text)
//         {
//             console.log(s)
//         }
//     }

// }

// object1("adnan ")
// object1(['a','d','n','a','n'])







// //Utility type in the typescript 
// //1. partial: make every property optional. so an object may leave any of them out.
// //2. required : make every property optional. including the ones makrjed ?. for examples branches 
// //3. readonly : stop you from changing a property after the object is created.
// //4. Pick : 'a' | 'b' builds a new type with only the properties you name.  


// interface collegetype {
//     name : string,
//     location : string,
//     students : number,
//     branch ? : number
// }

// let collegedata : Partial<collegetype> ={
//     name : "adnan",
//     location : "peshawar",
//     students : 25,
// }

// function getcollegedata (data : Partial <collegetype>) {

// }
// getcollegedata({name: "adnan", location: "peshawar"}) 



// function getcollegedata2 (data: Required<collegetype> ) {
//     return data ;

// }
// getcollegedata2({name: "adnan", location: "peshawar", students : 20, branch : 3}) 

// var getcollegedata3: Readonly<collegetype> ={
//     name : "adnan",
//     location : "peshawar",
//     students : 20
// }


// var getcollegedata4: Pick<collegetype, 'name' | 'location'> ={
//     name : "adnan",
//     location : "peshawar",
// }


//  unions and narrowing 
// 1.   return the id on the basis of the typeof id.. 
//  function describeId (id : string | number) : string  {

//     if (typeof id === "string")
//     {
//         return (`Name : ${id}`); 
//     }
//     else
//         return (`Number : ${id}`)
// }

// console.log(describeId("adnan"))
// console.log(describeId(12))

// 2.  return the string in uppercase while also the items in the list 
// function shout ( text : string | string[]): string[] {
    
//     if(Array.isArray(text))
//     {
//         return text.map(p => p.toUpperCase())
//     }
//     else 
//         return [text.toUpperCase()];
// }
// console.log(shout("adnan khan"))
// console.log(shout(['a','b']))


// 3.  return the first items of the list and give the error on the empty list 
// // Empty list: <your decision, in your own words>
// export function firstOrSelf(x: number | number[]): number {
//   if (Array.isArray(x)) {
//     if (x.length === 0) {
//         throw new Error("the list is empty")
//     }
//     return x[0];
//   }
//   return x;
// }

// console.log(firstOrSelf([1,2,3]))
// console.log(firstOrSelf([]))


//4.   Write type Size = "small" | "medium" | "large" and price(size: Size): number with switch (small 100, medium 150, large 200).


// type Size = "small" | "large" | "medium" | "X1";

// function price (size : Size ) : number | undefined
// {
//     switch (size) {
//         case "small":
//             return 100;
//         case "medium":
//             return 150;
//         case "large":
//             return 200;
//     }
// }
// console.log(price("small"));
// console.log(price("large"));
// console.log(price("medium"));
// console.log(price("huge"))


// 5.  Write type Status = "open" | "closed" and a function that returns true only for "open".

// type Status = "open" | "closed"

// function openStatus (status : Status) : boolean {

//     if(status == "open")
//         return true;

//     return false;
// }

// console.log(openStatus("open"))
// console.log(openStatus("closed"))


// interface and the utility types 

interface Patient {
    name : string;
    phone : string;
    city: string;
    note?: string
}

var object1 : Patient={
    name : "Adnan khan",
    phone : "03409374939",
    city : "Peshawar",
    note : "This is my intro"
}

// var object2 : Patient= {
//     phone : 123456,
//     city : "Malakand"
// }


function  updatePatient(p : Patient, changes : Partial<Patient>) {
    p.name = "saqib khan"
    changes.city ="lower dir";
}
