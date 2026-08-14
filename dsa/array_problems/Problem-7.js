//find Second largest

// version 1

function findSecondLargestElement(arr) {
  let largestElement = -Infinity;
  let secondLargestElement = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === undefined || typeof arr[i] === "string") {
      continue;
    }
    if (arr[i] > largestElement) {
      secondLargestElement = largestElement;
      largestElement = arr[i];
    } else if (arr[i] > secondLargestElement && arr[i] < largestElement) {
      secondLargestElement = arr[i];
    }
  }
  return secondLargestElement;
}

//Time complexity :  0(n)
// Space Complexity :  0(1)

//Testing
// let arr = [1, 6, 0, 4, 2, 86, 79.8,-86,,'',];
// let result = findSecondLargestElement(arr);
// console.log(result);
