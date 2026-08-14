//reverse String

//versin-1
//approch
//we strat loop from the reverse and make a new str and add each character on that

function ReverseStr(str){
    reverseStr = ''
    for(let i = str.length-1;i >= 0 ; i--){
        reverseStr+=str[i]
    }
    return reverseStr;
}

//Time complexity :  0(n)
// Space Complexity :  0(n)

//testing
let string = "  dom         text"
let result = ReverseStr(string)
console.log(result);
