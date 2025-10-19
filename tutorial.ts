/*let Pname: string = "sujan";
let id: number = 5;
let istrue: boolean = true;
let num: number[] = [1, 2, 3, 4];

let a: any = "hello",
  b = "world";

let concatenatevalue = (a: string, b: string) => {
  //let result: number = a + b;
  // return result;
  return a + b;
};
console.log(concatenatevalue("hello", "world"));
console.log(concatenatevalue("10", "5"));*/

interface UserInterface {
  id: number;
  Pname: string;
  age?: number;
  greet(message: string): void;
}
const User: UserInterface = {
  id: 22,
  Pname: "sujan",
  greet(message: string) {
    console.log(message);
  },
};
if (!User.age) {
  console.log("no age available");
} else {
  console.log(User.age);
}
User.greet("hello");
