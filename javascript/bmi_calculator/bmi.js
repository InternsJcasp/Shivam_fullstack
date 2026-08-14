
      let result = document.querySelector("#result");
      let form = document.querySelector("form");

      form.addEventListener("submit", function calculateBmi(e) {
        e.preventDefault();
        let weight = document.querySelector("#weight").value;
        let height = document.querySelector("#height").value;
      
        let meterHeight = height / 100;
        let bmi = weight / (meterHeight * meterHeight);
        console.log(bmi);
        if (weight ==  0 || height == 0) {
          result.innerHTML = "enter right value";
          return;
        }

        if (bmi < 18) {
          result.innerHTML = "UnderWeight";
        } else if (bmi >= 18 && bmi < 25) {
          result.innerHTML = "Normal Weight";
        } else if (bmi >= 25 && bmi < 30) {
          result.innerHTML = "OverWeight";
        } else if (bmi >= 30) {
          result.innerHTML = "obsese";
        }
      });
   