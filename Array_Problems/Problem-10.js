//Check Array is sorted

// version-1

// we comapre each element of the array to the next all elemnt using nested loop

function checkArraySoretd(arr) {
  let isSortedArray = true;
  if (arr.length < 1) {
    console.log("The array length must be more than 1 to find sorted array");
    return;
  }
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === undefined || typeof arr[i] === "string") {
      break;
      isSortedArray = false;
    }
    for (let j = i + 1; j < arr.length; j++) {
      if (!(arr[i] < arr[j])) {
        isSortedArray = false;
        break;
      }
    }
  }
  if (isSortedArray) {
    return console.log("Array is sorted");
  } else {
    return console.log("Array is not sorted");
  }
}

//Time complexity :  0(n^2)
// Space Complexity :  0(1)

//testing
let arr = [1, 2,3];
let result = checkArraySoretd(arr);
console.log(result);
