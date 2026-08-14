//Remove dulplicate from sorted Array

let arr = [1,2,2,3,4,4,5,]
function removeDulplicateFromSortedArray(arr){
let i = 0
let j = 1
while( j < arr.length){
    if(arr[i] !== arr[j]){
i++;
arr[i] = arr[j]
j++
    }else{
        j++
    }
}
return arr
}
let result = removeDulplicateFromSortedArray(arr)
console.log(result);



