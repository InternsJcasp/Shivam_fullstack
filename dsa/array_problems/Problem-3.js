//Sum of element

// version 1

//Approch
//declare a sum variable which initalize with 0
// use loop on array to go each elemnt
// add each elenment in the sum variable

function sumArrayElement(arr) {
  let sum = 0;
  if (arr.length < 1) {
    console.log("The sum of element cannot be find in the Empty array ");
    return;
  }
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

//Time complexity :  0(n)
// Space Complexity :  0(1)

//Time complexity :  0(n)
// Space Complexity :  0(1)

//testing-1
let arr = [4,79,2,7,9,4,-4];
let result = sumArrayElement(arr);
console.log(result);
