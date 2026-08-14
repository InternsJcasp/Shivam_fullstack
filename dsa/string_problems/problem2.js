//count vowel and consonats

//ver                                                                                                                                                                                                           

function countVowelAndConsonants(str){
    let consonatsCount = 0
    let vowelCount = 0
    if(str.length < 1){
            return str.length;
        }
    for(let i = 0; i < str.length ; i++){
        if(str[i] === ""){
            continue;
        }
        
if(
    str[i] === 'a' ||
    str[i] === 'e' ||
    str[i] === 'i' ||
    str[i] === 'o' ||
    str[i] === 'u' 
){
    vowelCount++
}else{
    consonatsCount++;
}
    }
    return {vowelCount ,consonatsCount};

}

let str = "shivam 123"
let result = countVowelAndConsonants(str)
console.log(result);
