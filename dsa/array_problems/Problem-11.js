//find missing number

//Aproch
//first find array higest and lowest value element
//use nested loop outer loop run from the highest element range 
//in inner loop check number is preset in array or not 


function findMissingNumber(arr) {
    let smallestElement = Infinity;
    let LargestElement = -Infinity;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === undefined || typeof arr[i] === "string") {
            continue;
        }
        if (arr[i] > LargestElement) {
            LargestElement = arr[i];
        }
        if (arr[i] < smallestElement) {
            smallestElement = arr[i];
        }
    }
    for (let i = smallestElement + 1; i < LargestElement; i++) {
        let isNumPresent = false;
        
        for (let j = 0; j < arr.length; j++) {
            if (arr[i] === undefined || typeof arr[i] === "string") {
                continue;
            }
            if (arr[j] === i) {
                isNumPresent = true;
                break;
            }
        }
        if (!isNumPresent) {
            console.log(i);
        }
    }
}
//Time complexity :  0(n^2)
// Space Complexity :  0(1)

//Testing
// let arr = [ 6, 2, 6, 9, "", ,-1];
// let result = findMissingNumber(arr);
// console.log(result);
