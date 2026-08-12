//Linear search

//version-1
//Approch
// we have array and value which we need to find in arrays elemnts
// we looping on array to get the match who equal to finding element

function linearSearch(arr, findingElement) {
  let isFindElement = false;
  if (findingElement == undefined || typeof findingElement === "string") {
    console.log("Need a valid search argument");
    return;
  }

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === findingElement) {
      isFindElement = true;
      console.log(`the finding element find successfully at ${i} index `);
      break;
      return;
    }
  }
  
  if (!isFindElement) {
    return console.log(`the finding element not in these array`);
  }
}

//Time complexity :  0(n)
// Space Complexity :  0(1)

//Testing
let arr = [1, 2, 3, 4, 6, 7, 8];
let result = linearSearch(arr, 3);
console.log(result);
