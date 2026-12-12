/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified.
// Do any of these variables need to be initialized when the page is loaded?
// When do they need to be reset or updated?

let costPerDay = 0;
let daysSelected = 0;
let calculatedCost = 0;

const monday = document.getElementById("monday");
const tuesday = document.getElementById("tuesday");
const wednesday = document.getElementById("wednesday");
const thursday = document.getElementById("thursday");
const friday = document.getElementById("friday");
const saturday = document.getElementById("saturday");
const sunday = document.getElementById("sunday");

const full = document.getElementById("full");
const half = document.getElementById("half");
const clearButton = document.getElementById("clear-button");

/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!

function selectDay(selected) {
  if (!selected.classList.contains("clicked")) {
    selected.classList.add("clicked");
    daysSelected = daysSelected + 1;
    calculate();
  }
}

monday.addEventListener("click", () => selectDay(monday));
tuesday.addEventListener("click", () => selectDay(tuesday));
wednesday.addEventListener("click", () => selectDay(wednesday));
thursday.addEventListener("click", () => selectDay(thursday));
friday.addEventListener("click", () => selectDay(friday));
saturday.addEventListener("click", () => selectDay(saturday));
sunday.addEventListener("click", () => selectDay(sunday));

/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.

clearButton.addEventListener("click", () => {
  monday.classList.remove("clicked");
  tuesday.classList.remove("clicked");
  wednesday.classList.remove("clicked");
  thursday.classList.remove("clicked");
  friday.classList.remove("clicked");
  saturday.classList.remove("clicked");
  sunday.classList.remove("clicked");
  daysSelected = 0;
  calculatedCost = 0;
});

/********* change rate *********/
// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, remove it from the "full" element, and recalculate the total cost.

// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" and removed from "half", and the total cost is recalculated.

half.addEventListener("click", () => {
  costPerDay = 20;
  half.classList.add("clicked");
  full.classList.remove("clicked");
  calculate();
});

full.addEventListener("click", () => {
  costPerDay = 35;
  full.classList.add("clicked");
  half.classList.remove("clicked");
  calculate;
});

/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value

function calculate() {
  calculatedCost.innerHTML = costPerDay * daysSelected;
}
