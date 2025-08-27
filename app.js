const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");

let convertedAmt = document.querySelector(".msg");


for (let select of dropdowns) {
  for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    console.log(currCode);
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "PKR") {
      newOption.selected = "selected";
    }
    select.append(newOption)
  }
  select.addEventListener('change', (evt) => {
    updateFlag(evt.target);
  })
}

const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value < 1 ? 1 : amount.value;
  amount.value = amtVal;

  const from = fromCurr.value.toLowerCase();
  const to = toCurr.value.toLowerCase();
  const url = `${BASE_URL}/currencies/${from}.json`;

  let response = await fetch(url);
  if (!response.ok) {
    response = await fetch(`https://latest.currency-api.pages.dev/v1/currencies/${from}.json`);
  }

  if (response.ok) {
    const data = await response.json();
    const rate = data[from]?.[to];
    if (rate) {
      let converted = amtVal * rate;
      convertedAmt.innerText = `${amtVal} ${fromCurr.value} = ${converted} ${toCurr.value}`;
    }
  }
}


const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode]

  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

  let img = element.parentElement.querySelector("img")
  img.src = newSrc;
}

btn.addEventListener("click", async (e) => {
  e.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", () => {
  updateExchangeRate();
});
