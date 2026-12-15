const name = "ritu"
const repoCount = 50

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String('ritu-mis-hra')

console.log(gameName[2]);
console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('m'));

const newString = gameName.substring(0,4);
console.log(newString)

const anotherString = gameName.slice(-7, 5);
console.log(anotherString);

const newS = "        ritu     ";
console.log(newS);
console.log(newS.trim());

const url = "https://ritu.com/ritu%20mishra"
console.log(url.replace('%20', '-'))
console.log(url.includes('baby'))

console.log(gameName.split('-'))