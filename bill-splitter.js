const billInput = document.querySelector("#bill");
const tipInput = document.querySelector("#tip");
const peopleInput = document.querySelector("#people");

const errorMsg = document.querySelector("#error");
const tipOut = document.querySelector("#tip_amount");
const totalOut = document.querySelector("#total");
const personOut = document.querySelector("#per_person");

function splitCalculator() {
    // 1. Read the raw input values
    const billValue = billInput.value.trim();
    const tipValue = tipInput.value.trim();
    const peopleValue = peopleInput.value.trim();

    // 2. Check that all fields have been filled in
    if (
        billValue === "" ||
        tipValue === "" ||
        peopleValue === ""
    )
    {
        errorMsg.textContent = "Please fill in all three fields.";
        tipOut.textContent = "-"
        totalOut.textContent = "-"
        personOut.textContent = "-"
        return;
    }
    // 3. Convert the inputs into numbers
    const bill = Number(billValue);
    const tipPercent = Number(tipValue);
    const people = Number(peopleValue);

    // 4. Reject invalid or negative values
    if (
        !Number.isFinite(bill) ||
        !Number.isFinite(tipPercent) ||
        !Number.isFinite(people) ||
        bill<0 ||
        tipPercent < 0 ||
        people <= 0 ||
        !Number.isInteger(people)

    )
    {
        errorMsg.textContent = "Invalid Input. Please enter Valid amounts and a whole number of people.";
        tipOut.textContent = "-";
        totalOut.textContent = "-";
        personOut.textContent = "-";
        return;
    }

    //5. Perform the calculations
    const tip = bill * (tipPercent / 100);
    const total = bill + tip;
    const perPerson = total/people;

    //6. Clear any previous error
    errorMsg.textContent = "";

    //7. Display the results as pounds + pence
    const money = (amount) => new Intl.NumberFormat('en-GB', {
        style: 'currency',
        currency: 'GBP'
    }).format(amount);

    tipOut.textContent = money(tip);
    totalOut.textContent = money(total);
    personOut.textContent = money(perPerson);



}


billInput.addEventListener("input", splitCalculator);
tipInput.addEventListener("input", splitCalculator);
peopleInput.addEventListener("input", splitCalculator);

console.log(billInput.value);
console.log(tipInput.value);
console.log(peopleInput.value);