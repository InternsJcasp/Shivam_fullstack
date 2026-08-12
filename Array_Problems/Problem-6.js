// count even and odd


//verion-1

// Approch
//declare even and odd count variable
//check if number divide 2 and remainder will 0 so increase even count else odd count increase 

function countEvenAndOddInArray(arr){
let evenNumberCount = 0
let oddNumberCount = 0
for(let i = 0 ; i < arr.length ; i++){
    if(arr[i] === undefined || typeof arr[i] === 'string'){
        continue;
    }
    if(arr[i] % 2 === 0){
        evenNumberCount++;
    }else{

        oddNumberCount++;
    }
}
return evenNumberCount,oddNumberCount
}
  
//Time complexity :  0(n)
// Space Complexity :  0(1)


 //Testing
// let arr = ["",,35]
// for(let i = 0 ; i < arr.length ; i++){
//     if(arr[i] === undefined || typeof arr[i] === 'string'){
//         continue;
//     }
//     if(arr[i] % 2 === 0){
//         evenNumberCount++;
//     }else{

//         oddNumberCount++;
//     }
// }
let arr = [1,2,3,5,5,6,8,89,]
let result = countEvenAndOddInArray(arr)
console.log(result);

