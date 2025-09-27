const prompt = require('prompt-sync')();

let people = ["Greg", "Mary", "Devon", "James"];

for (let i = 0; i < people.length; i++) {
    console.log(people[i]);
}
people.shift();
people.pop();
people.unshift("Matt");
people.push("Rashad");
let peopleCopy = people.slice(2);
console.log(peopleCopy);
let maryIndex = people.indexOf("Mary");
console.log(maryIndex);
let fooIndex = people.indexOf("Foo");
console.log(fooIndex);
people = ["Greg", "Mary", "Devon", "James"];
people.splice(2, 1, "Elizabeth", "Artie");
console.log(people);
let withBob = people.concat("Bob");
console.log(withBob);