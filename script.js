let transactions = JSON.parse(localStorage.getItem("exp")) || [];

function addTransaction() {
  const text = document.getElementById("text").value;
  const amount = Number(document.getElementById("amount").value);

  transactions.push({ text, amount });
  localStorage.setItem("exp", JSON.stringify(transactions));
  render();
}

function deleteTran(i) {
  transactions.splice(i, 1);
  localStorage.setItem("exp", JSON.stringify(transactions));
  render();
}

function render() {
  let list = document.getElementById("list");
  let bal = 0;
  list.innerHTML = "";

  transactions.forEach((t, i) => {
    bal += t.amount;
    list.innerHTML += `
      <li>
        ${t.text} (${t.amount})
        <button onclick="deleteTran(${i})">X</button>
      </li>`;
  });
  document.getElementById("balance").innerText = bal;
}
render();
