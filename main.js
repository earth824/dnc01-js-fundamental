// alert('Hello from external js file');
// prompt('Enter your name');
// confirm('Are you ready');

// console.log('Test from main.js');

// Statement
/*
// this code is for alert the response to user
alert('Hello Test Test');
prompt('Enter your name');

*/

// varaible (const, let, var)
// OLD WORLD JAVASCRIPT (BEFORE 2015 (ES6)) only var
// problem (scope)
// var age = 20;
// // MODERN JAVASCRIPT (ES6) introduce const and let
// var a = 'hello';
// const b = 'world'; // constant cannot reassign new value
// let c = 'blabla'; // let can reassign value, initialize value
// let d; // no initailize value
// d = 'ajsasjasa';
// const e = 'tesssss';
// e = 'reassaign';

// let f='f',g='g'

// const age = 20;
// const age = 25;
// let address = 'sumday';
// let address = 'sumone';
// var age = 20;
// var age = 50;

// const _test1$ = 'hello';
// const 1a = 'kkk'
// const if = ''

// my age
// CamelCase
// const myAge = 50;
// // snake_case
// const my_age = 50;
// // PascalCase
// const MyAge = 50;

// const APP_NAME = 'shopee';
// const app_name = 'shopee';
// const App_Name = 'shopee';

// dynamic type
// let firstName = 'John'; // firstName store string value
// firstName = 20; // firstName convert from string to number
// static type
// typescript
// let firstName = 5;
// firstName = 20;

// firstName.toUpperCase(); // JOHN

// const lastName = 'Doe';
// const birthYear = "2000";
// const nickname = `jo`;

// const phrase = 'Hello ' + lastName; // Hello Doe
// const phrase1 = `Hello ${lastName}`; // Hello Doe

// const longWord = 'heloo my name is john doo'
// const longword1 = `
// hellos
// sdsksd
// sdsd
// `

// const canEdit = false;
// const canEdit = null;
// let a = '200';
// console.log(a);

// const a =  // receive data from user
// const str = 'jame';
// const num = 55;
// const bool = num > 60; // false
// let und; // undefined
// const nil = null;

// const result = typeof nil; // 'null'
// console.log(typeof typeof num); // 'number' ==> 'string'
// console.log(result);

// const input = 45;
// #1
// const result = String(input); // '45'
// #2
// string + number ==> string + string
// const result = '' + input; // '' + String(45) ==> '45'
// // #3
// const result1 = `${input}`;
// console.log(typeof result);

// const result = Number();
// console.log(result);

// const test = '    560     ';
// const result = Number(test); // trim test ===> '560' ===> Number('560') ===> 560
// const test = '         ';
// const result = Number(test); // trim test ===> '' ===> Number('') ===> 0

// const input = +prompt('Enter number');
// console.log(input);
// console.log(typeof input);

// const result = '' + 5 // '5'
// const result1 = '' * 20 // '' ==> 0 * 20 => 0

// const a = true;
// const b = !a; // false

// const c = true;
// const d = false;
// const e = c && d; // true && false ==> false
// // true && true ===> true
// // true && false ===> false
// // false && true ====> false
// // false && false ===> false

// const f = false;
// const g = true;
// const h = f || g; // true

// // true || true ===> true
// // true || false ===> true
// // false || true ====> true
// // false || false ===> false

// let num = 20;
// num++;

let num = 50; // Box:num ===> 50
// num = num + 20 // Box:num ===> 50 +20 ==> 70
num += 20;
num -= 5; // num = num - 5
num *= 2; // num = num * 2
