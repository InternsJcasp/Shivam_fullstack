
      let result = document.querySelector("#result");
      let form = document.querySelector("form");

      form.addEventListener("submit", function checkPalidrone(e) {
        e.preventDefault();
        let string1 = document.querySelector("#string1").value;
  let palidrone = string1.split("").reverse().join("")
  if(palidrone === string1){
    result.innerHTML = "Yes String is Palidrone"
  }else{
      result.innerHTML = "No, String is Palidrone"
  }
        
      
        
      });
   
let str = "madamm"
let palidrone = str.split("").reverse().join("")
if(str === palidrone){
    console.log("yes");
    
}