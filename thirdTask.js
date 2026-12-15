/////// first problem 

// let word = "12-"

// let a = 1
// let b = 1

// if(word[a]==='-')
// {
//     console.log(true);
// }
// else{
//     console.log(false);
// }


/////////////// second problem

// let arr = [1,2,0,4,0,5,6]
// let newArr = [...arr];
// for (let i = 0; i < arr.length; i++) {
//     if(arr[i]===0)
//     {
//         for(let j =0 ; j<i;j++)
//         {
//             newArr[j]=arr[i-(j+1)]
//         }
//         arr = [...newArr]
//     }
//     console.log(newArr);
    
// }



////////////////// third problem

let arr = [1,3,2,3,5,0]
let count = 0;
for(let i = 0;i<arr.length;i++)
{
    let next =arr[i] + 1
    if(arr.includes(next) )
        count++;
}

console.log(count);
