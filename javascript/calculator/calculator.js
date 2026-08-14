let result = document.querySelector("#result");
let form = document.querySelector("form");

form.addEventListener("submit", function calculation(e) {
  e.preventDefault();
  let input1 = Number(document.querySelector("#input1").value);
  let input2 = Number(document.querySelector("#input2").value);
  submitter = e.submitter;
  if (submitter.innerText === "add") {
    let output = input1 + input2
   isNaN(output)? result.innerHTML = "enter a valid number":  result.innerHTML = output;

  }
  if (submitter.innerText === "subtract"){
    let output = input1 - input2
      isNaN(output)?  result.innerHTML = "enter a valid number": result.innerHTML = output ;

  }
  if (submitter.innerText === "multiply") {
    let output = input1 * input2
   isNaN(output)? result.innerHTML = "enter a valid number" :result.innerHTML = output;

  }
  if (submitter.innerText === "divide") {
    let output = input1 / input2
    isNaN(output)? result.innerHTML = "enter a valid number":  result.innerHTML = output;

  }
});
