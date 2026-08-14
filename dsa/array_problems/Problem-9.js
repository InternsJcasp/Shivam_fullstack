  // left rotate array by 1

  //vwrsion-1
//approch
//store first elemnt in temp and set arr[i] with arr[i+1]

  function RotateByLeftOne(arr){
    let temp = arr[0]
    for(let i = 0;i < arr.length-1 ;i++ ){
      
      arr[i] = arr[i+1]
    }
    arr[arr.length-1] = temp
    return arr;
    
  }
  //Time complexity :  0(n)
// Space Complexity :  0(1)

  //testing
  let arr = [,1,2,3,4,]
  let result = RotateByLeftOne(arr)
  console.log(result);
  