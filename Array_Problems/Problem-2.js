//Minimum element

//Version-1

//Approch
//first we declare a first elemnt as smallest
//we start loop for the which check each elemnt and check the elemnt is smallest then than the first declare variable
//if array index element smallest then the first declare elemnt so it chnage the smallest element to that element

function smallestArrayElement(arr) {
  if (arr.length < 1) {
    console.log("The smallest element cannot be find in the Empty array ");
    return;
  }
  let smallestElement = Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === undefined || typeof arr[i] === "string") {
      continue;
    }
    if (arr[i] < smallestElement) {
      smallestElement = arr[i];
    }
  }
  return smallestElement;
}

//Time complexity :  0(n)
// Space Complexity :  0(1)

//Testing
let arr = [1, 7, 4, 9, 6, 3, "", ,];
console.log(smallestArrayElement(arr));
