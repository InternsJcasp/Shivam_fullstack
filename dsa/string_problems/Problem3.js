//counts words in a sentence
 
function countWords(str){
    let count = 0
    for(let i = 0 ; i < str.length ; i++){
        if(str[0] !== " "){
            count++;
            continue;
        }if(str[i-1] === " "){
            count++
        }
    }
    return count;
}

let str = "hello world"
let result = countWords(str) 
console.log(result);
