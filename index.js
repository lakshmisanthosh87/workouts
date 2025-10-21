// 1.find the given number is palindrom


// let rev=str.split("").reverse().join("")


// if(str==rev){
//     console.log("palaindrom")
// }
// else{
//     console.log("Not a palindrom")
// }


// or

// let  str="malayalam";
//  let rev=""
// for(i=str.length-1;i>=0;i--){
   
//     rev+=str[i];

// }
//    console.log(rev)

//     if(str === rev){
//     console.log("palindrom")
// }
// else{
//     console.log("not a palindrom")
// }



// let Todo=[];
// while(true){
//     let input=prompt(`enter input value \n [1] add task \n [2] display task \n [5] exit`)
//     if(input=="1"){
//         let task=prompt("enter a word")
//         Todo.push(task)
        
//     }
//     else if(input=="2"){
//             str=``
//             for(let i=0;i<Todo.length;i++){
//                 str+=`[${i+1}] ${Todo[i]} \n`
//             }
//             alert(str)
//     }
//     else if(input=="5"){
//         break;
//     }
//     else("invalid ")

// }



// while(true){
//     let str = prompt("Enter a word (or type 'exit' to stop):");

//   if (str.toLowerCase() === "exit") {
//     break; 
//   }


//     let rev=str.split("").reverse().join("")

//     if(str==rev){
//     alert("palaindrom")
// }
// else{
//     alert("Not a palindrom")
// }

// }


// 2.count the No.of vowels in a string 

// let str="malaylkamei"
// for ( let i=0;i<str.length;i++){
//     if(str[i]==="a"||str[i]==="A"||str[i]==="e"||str[i]==="E" || str[i]=="o" || str[i]==="O"||str[i]==="i"||str[i]==="I"||str[i]==="u"||str[i]==="U"){
//         console.log(str[i])
        
//     }
    
    
// }



// 3.find the lenght of a string without using string methods 
// let str = "malayalam";
// let count = 0;

// for (let i = 0; str[i] !== undefined; i++) {
//   count++;
// }

// console.log(count); 



// 4.replace all space with "-" 

// let str="hello team have a good day"

// let strr=str.split(" ").join("-")
// console.log(strr)


// 5.count the duplicate character in a string 

// let str="malayalam"
// let count={ }
// for(i=0;i<str.length;i++)
// {
//     char=str[i]

//     if(count[char]){
//         count[char]++
//     }
//     else{
//         count[char]=1
//     }
// }


// for (let char in count) { 
//     if (count[char] > 1) {
//         console.log(`${char} = ${count[char]}`);
//     }
// }


// 6.extract only numbers from string 

// let str ="hello321";
// let num=""
// for(let i=0;i<=str.length;i++){
//     if(str[i]!=""){
//        num+=str[i]
//     }
// }
// console.log(num)

// 7.find the largest and smallest number in array 

// let arr=[1,45,78,23,3,8]
// let temp
// for (let i=0; i<arr.length; i++) {
//   for (let j=i+1; j<arr.length; j++) {
//     if (arr[i] > arr[j]) {
//       temp = arr[i];
//       arr[i] = arr[j];
//       arr[j] = temp;
//     }
//   }
// }
// console.log(arr[0])
// console.log (arr[arr.length-1])
// console.log(arr)


// 8.merge two array and remove duplicate 

// let arr1=[1,2,3,4,5,3,4]
// let arr2=[2,4,7,8,9]
// let arr3= arr1.concat(arr2)
// let newarry = []

// for(i=0;i<arr3.length;i++){

//     if (!newarry.includes(arr3[i])) {
//   newarry.push(arr3[i]); 
// }

// }
// console.log(newarry)
// console.log(arr3)



// 9.remove false value from array 

// let arr=[0,1,false," ",null,6]

 
//  let newarry = [];

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] && arr[i] !== " ") {
//     newarry.push(arr[i]);
//   }
// }

// console.log(newarry);

// console.log(arr)



// 10.wirte a swap program without use temp variable 


// let a=12
// let b=10;

// a=a+b
// console.log(a)
// b=a-b
// console.log(b)
// a=a-b
// console.log(a)


//11.factorial of a given number

// let num=5





// 12.reverse a number using while loop 

// let num=123;

// let rev = 0
// while(num!==0){
//     let mode=num%10;
//     rev=rev*10+mode;
//     num=Math.floor(num/10)
// }
// console.log(rev)





//13. find the sum of even and odd repeatly (1-50)

// let sum=0
// let odd=0
// for (let i=1;i<=50;i++){
//     if(i%2==0){
//         sum+=i
//         // console.log(sum)
//     }
//     else{
        
//         odd+=i
//         // console.log(odd)
//     }
// }

//  console.log(sum)
// console.log(odd)




// 14.find the largest digit in (927) 
// let num = 927;
// let largest = 0;
// while (num > 0) {
//   let digit = num % 10; 
//   if (digit > largest) {
//     largest = digit;
//   }
//   num = Math.floor(num / 10); 
// }

// console.log(largest);


// 15.find the given num is prime or not 

let num=3;
for (let i=1;i>0;i++){
    if(num%i==0)
    {
        console.log(i)
    }
}
