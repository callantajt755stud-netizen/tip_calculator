const billInput = document.getElementById('bill');
const tipInput = document.getElementById('tip');
const peopleInput = document.getElementById('people');
const calculateBtn = document.getElementById('calculate');
const result = document.getElementById('result');

calculateBtn.addEventListener('click', () => {
  const bill = parseFloat(billInput.value);
  const tipPercent = parseFloat(tipInput.value);
  const people = parseInt(peopleInput.value);
  if (!bill || !tipPercent || !people) {
    result.textContent = "Please enter valid values.";
    return;
  }
  const totalTip = (bill * (tipPercent / 100));
  const totalPerPerson = (bill + totalTip) / people;
  result.textContent = `Tip: $${totalTip.toFixed(2)}, Total per person: $${totalPerPerson.toFixed(2)}`;
});
