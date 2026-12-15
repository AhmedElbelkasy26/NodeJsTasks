//////// problem1 

// let num = 7
// for(let i = 1; i <= num;i++)
// {
//     if(num%i == 0)
//         console.log(i)
// }



///////////////////////////////// problm2 



// let num = 5
// let num2 = 10
// let bigest = num;
// if(num2 > bigest)
//     bigest = num2
// for(let i = bigest; i > 0;i--)
// {
//     if(num%i == 0 && num2%i == 0)
//     {
//         console.log(i)
//         break;
//     }
// }

///////////////////////////// problem4
// sum of odd numbers between two numbers

let num1 = 4
let num2 = 10
let smallest = num1
if (num2 < smallest)
    smallest = num2
let sum =0 ;
for(let i = smallest ; i <= num2 ; i++)
{
    if(i%2 !=0)
        sum +=i
}
console.log("the sum is: " + sum)

