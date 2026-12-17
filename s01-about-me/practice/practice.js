//THis is my first practice file in javascript 
//So i will be offensive to this in my first practice file in javascript




/*console.log("Hello!BellaRossa");

console.log(2+3);
console.log(5+6);
console.log(7+8);
*/
/* need mjs 
import {createInterface} from "node:readine/promises";
import {stdin as input, stdout as output} from "node:process";
const rl = createInterface({input, output});
const name = await rl.question("Whats your name?");
const age = await rl.question("how old are you?");
const country = await rl.question("Where are your from?");
rl.close();
console.log('Hello ${name}!Welcome to my first javascript practice file.You are ${age}');
console.log("Your name length is:"+name.length+ "nice to meet you");

*/

const rows = ["Hello! BellaRossa", "2+3", "5+6", "7+8"];
const width = 26;
console.log("+"+ "-".repeat(width)+ "+");
for (const r of rows) console.log("| " + r.padEnd(width - 2) + " |");
console.log("+" + "-".repeat(width) + "+");