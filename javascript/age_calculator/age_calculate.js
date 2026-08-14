let result = document.querySelector("#result");
let form = document.querySelector("form");

form.addEventListener("submit", function calculateAge(e) {
  e.preventDefault();
  let birthDateValue = document.querySelector("#birthdate").value;
  let birhDate = new Date(birthDateValue);
  let currentDate = new Date();
  let year = currentDate.getFullYear() - birhDate.getFullYear();
  let month = currentDate.getMonth() - birhDate.getMonth();
  let day = currentDate.getDay() - birhDate.getDay();

  if (month < 0) {
    year--;
    month = month + 12;
  }
  if (day < 0) {
    month--;
    day = day + 30;
  }
 result.innerHTML = `${year}Year ${month} months ${day} days`
});
