//Maximum consecutive of one


function findingMaximumConsecutiveOfOne(arr){
    let currentCount = 0
    let largestCount = 0
    for(let i = 0 ; i < arr.length ;i++){
        if(arr[i] != 1 ){
            currentCount = 0
        }else {
            currentCount++;
        }
        if(currentCount > largestCount){
            largestCount = currentCount
        }
        
    }
    return largestCount
}

//Time complexity :  0(n)
// Space Complexity :  0(1)


//testing
let arr = [0,1,1,1,,0,0,1,0,0,1,1,1,1,0,1]
let result = findingMaximumConsecutiveOfOne(arr) 
console.log(result);
