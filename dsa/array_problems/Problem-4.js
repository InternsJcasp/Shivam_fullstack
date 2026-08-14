//Reverse array

// version 1
//Approch
//we use two pinter right and left
//swap the elemnt anf right do ++ and left side --
function ReverseArray(arr){
    let left = 0
    let right = arr.length-1
    while(left < right){
        let temp = arr[left]
        arr[left] = arr[right]
        arr[right] = temp
        left++;
        right--
    }
    return arr;
}

//Time complexity :  0(n)
// Space Complexity :  0(1)

//testing
let arr = [1,2,3,4, , ]
let result = ReverseArray(arr)
console.log(result);






