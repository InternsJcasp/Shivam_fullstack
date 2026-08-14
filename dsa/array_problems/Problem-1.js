//Largest - Element

//Version-1

//Approch
//first we assume the largest number is first index element if then we use loop which check every elemt of array for largest if another element is largest the largest element will chnage to that element

function findLargestElement(arr) {
  let largestElement = -Infinity;
  if (arr.length < 1) {
    console.log("The largest element cannot be find in the Empty array ");
    return;
  }
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === undefined || typeof arr[i] === "string") {
      continue;
    }
    if (arr[i] > largestElement) {
      largestElement = arr[i];
    }
  }
  console.log(largestElement);
}

//Time complexity :  0(n)
// Space Complexity :  0(1)

//Testing
// let arr = [, , 1, 2, 3, 4, , "", -10];
// findLargestElement(arr);
