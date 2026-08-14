//Intersection of array


//version-1
//approch
// we compare one array with other and find common elemnt
//push common elment in result and if already that elemet exists in results so we skip that iteration
function intersectionOfArray(arr1, aar2) {
  let result = [];
  let index = 0;
  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]) {
        if (result.includes(arr1[i])) {
          continue;
        } else {
          result[index] = arr1[i];
          index++;
        }
      }
    }
  }
  return result;
}

//Time complexity :  0(n^2)
// Space Complexity :  0(n^2)


//testing
// let arr1 = [1, 2, 2,3, 4, 5];
// let arr2 = [2, 5, 2, 7, 8];
// let result = intersectionOfArray(arr1, arr2);
// console.log(result);
