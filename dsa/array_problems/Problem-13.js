//Majority Element

//version - 1
//approch
// use nest loop to compare each element with each other and count it frquency
// if freaquency is of any elemnt more than the arr.length/2 so that is over majority elemnt
let arr = [1, 2, 2, 2, 3, 2, 7];
function findMajorityElement(arr) {
  let majorityElement;
  let isMajorityElement = false;
  for (let i = 0; i < arr.length; i++) {
      let count = 1;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        count++;
      }
    }
    if (count > arr.length / 2) {
      isMajorityElement = true;
      majorityElement = arr[i];
    }
  }
  return isMajorityElement
    ? majorityElement
    : console.log("No majority element in array");
}
let result = findMajorityElement(arr);
console.log(result);
