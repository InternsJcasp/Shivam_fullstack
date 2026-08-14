
      let result = document.querySelector("#result");
      let form = document.querySelector("form");

      form.addEventListener("submit", function calculateBmi(e) {
        e.preventDefault();
        let farenhit = document.querySelector("#temp").value;
        let celcius = Math.floor((farenhit - 32) * 5/9)
        result.innerHTML = `Temprature is  ${celcius} degree celcius`
        
      });
   