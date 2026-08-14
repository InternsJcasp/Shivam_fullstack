//Moves Zeros arrays to end

//version-1
//we use two pointer for check zero and swap
//if get we get two zero at neighbour so we increse the highest pointer with 1 and so on

function movesZerosToTheEnd(arr) {
  let i = 0;
  let j = i + 1;
  while (j < arr.length) {
    if (arr[i] === undefined || typeof arr[i] === "string") {
      i++;
      j++;
      continue;
    }
    if (arr[i] === 0 && arr[j] === 0) {
      j++;
      continue;
    }
    if (arr[i] === 0 && arr[j] !== 0) {
      arr[i] = arr[i] + arr[j];
      arr[j] = arr[i] - arr[j];
      arr[i] = arr[i] - arr[j];
    }
    i++;
    j++;
  }
  return arr;
}

//Time complexity :  0(n)
// Space Complexity :  0(1)

//Testing
let arr = ["", 1, 2, 0, 5, 6, 0, 0, 0, 0, 3];
let result = movesZerosToTheEnd(arr);
console.log(result);
