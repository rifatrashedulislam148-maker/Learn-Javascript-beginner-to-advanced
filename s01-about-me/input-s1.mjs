//user input ar jonno mjs diye imiiort korte hobe
import {createInterface} from "node:readline/promises";
import{stdin as input, stdout as output} from "node:process";

const rl = createInterface({input, output});
const name =await rl.question("Whats your name?");
const age =await rl.question("whats your age?");
const country =await rl.question("Whats your country?");
const write1 = await rl.write("Enter your email address:");
 rl.close();
 console.log('Hello:${name}! Welcome to my first javascript practice file. You are ${age} years old and you are from ${country}. Your email address is ${write1}.');
console.log("Your name length is:" +name.length+ "nice to meet you");


