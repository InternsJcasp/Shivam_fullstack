//Product exept self

//version-1
//aproch
//we use nested loop and comapre i and j value to calculate product

function productExceptSelf(arr) {
    let resultArr = [];
    let index = 0;
    
    for (let i = 0; i < arr.length; i++) {
        let product = 1;
        if (arr[i] === undefined || typeof arr[i] === "string") {
      continue;
    }
    for (let j = 0; j < arr.length; j++) {
      if (arr[j] === undefined || typeof arr[j] === "string") {
        continue;
      }
      if (i !== j) {
        product = product * arr[j];
    }
}
resultArr[index] = product;
index++;
}
return resultArr;
}

//Time complexity :  0(n^2)
// Space Complexity :  0(n^2)


//testing
// let arr = [1, 2, 3, 4, 5, ,];
// let result = productExceptSelf(arr);
// console.log(result);
