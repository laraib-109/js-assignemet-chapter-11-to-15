// chapter # 11
// question # 7

var secretnum = 4 ;
var guess = +prompt("Guess the secret number from 1 to 10::");

if(guess === secretnum){
  alert("Bingo! correct answer")  ;
}

else if(guess === secretnum  +1 || guess === secretnum -1 ){
alert("Close enough to the correct answer ..");
}

else{
 alert("Try again...!") ; 
}

// chapter # 11
// question # 8

let numb = prompt('Enter a number..?')

if(numb % 3 === 0){
  document.write("<h1>Number is divisble by 3</h1>");
}

else{
  document.write("<h1>Number is not divisble by 3</h1>");
}


// chapter # 11
// question # 8

let even = prompt("Enter a number..")

if(even % 2 === 0){
  alert("This is even number.") 
}
else{
  alert("This number is odd number.")  
}

// chapter # 11
// question # 9

let temp = +prompt("what is today's temperature..?")

if(temp > 40){
//   alert('It is too hot  outside.') ; 
  document.write("<p>It is too hot  outside.</p>")
}

else if(temp > 30){
    // alert("The weather today is normal.");
     document.write("<p>The weather today is normal</p>")
}

else if(temp > 20){
//  alert("Today's weather is cool.") ;  
  document.write("<p>Today's weather is cool.</p>")
}

else if (temp > 10) {
//  alert("OMG! Today's weather is cool.")   
  document.write("<p>OMG! Today's weather is cool.</p>")
}

else{
 alert("please enter tempertaure...")   
}


// chapter # 11
// question # 10

let num1 = prompt("enter first number..")
let num2 = prompt("enter second number..")
let signs = prompt("enter operations ( +, -, *, /, % )")
let result;

if(signs === "+"){
result = num1 + num2;
}

else if (signs === "-"){
    result =  num1 - num2 ;
}

else if (signs ===   "*"){
    result =  num1 * num2 ;
}

else if (signs === "/"){
    result = num1 / num2 ; 
}

else if (signs === "%"){
    result = num1 % num2 ;
}

else {
    alert("choose from (+, -, *, /, % ) only these operations..")
}


if(result !== undefined){
  document.write("<h2> RESULT =  </h2>"+ result );
}


// <.......CHAPTER # 12 STARTED.......>

//chapter #12
//question #1
    let input = prompt("enter a single charachter");
        if (input.length !== 1) {
            alert("pls enter exactly one charachter");
        }
      
        else{
      let ascii = input.charCodeAt(0);    
            if (ascii >= 48 && ascii <= 57) {
                console.log(" the input is a number ");
                
            }
            else if (ascii >= 65 && ascii <= 90) {    console.log("the input is uppercase letter");
               
            }
            else if (ascii >= 97 && ascii <= 122) {
        
               console.log("the input is lower case letter.");
               
            }
            else {
             alert(" the input is neither a number nor a letter")
            }
        }


//chapter #12
//question #2
let numb1 = parseInt(prompt("Enter the first integer"));
let numb2 = parseInt(prompt("Enter the second integer"));

if (numb1 > numb2) {
   alert("The larger number is: " + numb1);
   console.log("The larger number is: " + numb1);
   

} else if (numb2 > numb1) {
  console.log("The larger number is: " + numb2 );
  

} else {
      alert("Both numbers are equal.");
}


//chapter #12
//question #3
let numbers = parseFloat(prompt("enter a number"));

 if(numbers < 0){
    alert("the number is positive");   
 }
 else if(numbers > 0){
    alert("the number is negative");
 
 }

 else{
    alert("the number is zero");
 }
 
 //chapter #12
//question #4

let char = prompt("Enter a single character:");

if (char.length === 1) {
    let isVowel = (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u');
   console.log("true");
} else {
    console.log("False");
}

// ....CHAPTER # 13 STARTED....

//chapter #13
//question #5

let correctPassword = "secret123";  

let userPassword = prompt("Enter your password:");  

if ("null") {
    alert("Please enter your password");  
} 
else if (userPassword === correctPassword) {
   document.write( "<h2>Correct! The password you entered matches the original password.</h2>");  
} 
else {
    alert("Incorrect password"); 
}

//chapter #13
//question #6

var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
}
 else {
    greeting = "Good evening";
}

//chapter #13
//question #7

let time = prompt("enter a time in 24 hours format( between 0000 to 2400 )");

if (time >= 0 && time < 1200) {
    document.write("<h3>Good Morning!</h3>");
} 
else if (time >= 1200 && time < 1700) {
      document.write("<h3>Good Afternoon!</h3>");
} 
else if (time >= 1700 && time < 2100) {
      document.write("<h3>Good Evening!</h3>");
} 
    

 else if (time >= 2100 && time <= 2359) {
       document.write("<h3>Good Night!</h3>")
}
 else {
    alert("Invalid time");
}

// .....CHAPTER # 14 STARTED.....


//chapter #14
//question #1

let studentNames = [ ];
console.log( "student name:", studentNames)


//chapter #14
//question #2

let Newstudentname = new Array();
console.log( "New student name:" , Newstudentname);



//chapter #14
//question #3

let fruits =["apple", "mango", "banana" , "orange" , "peach"]; //this is string array
console.log("fruits name:", fruits);

//chapter #14
//question #4

let number = [10 , 20 , 30 , 40 , 50]; //this is number array
console.log("numbers:" , number);

// .....CHAPTER # 15 STARTED.....

//chapter #15
//question #5

let ispresent = [true , false , true , false] //this is boolean array
console.log("boolean:", ispresent);

//chapter #15
//question #6

             //string ,//number , //boolean
let mixed = ["potato",   250 ,      true]; //this is mixed array
console.log("mixed array:", mixed);


