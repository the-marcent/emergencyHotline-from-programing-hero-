const heartCount = document.getElementById("heart-count");
const coinCount = document.getElementById("coin-count");
const copyCount = document.getElementById("copy-count");
const historyList = document.getElementById("history-list");

let hearts = 0;
let coins = 100;
let copies = 0;

// card
document.getElementById("cards").addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) return;

  const card = button.closest(".card");
  const name = card.querySelector(".name").textContent;
  const number = card.querySelector(".number").textContent;

  if (button.classList.contains("heart-btn")) {
    hearts++;
    heartCount.textContent = hearts;
  } else if (button.classList.contains("copy-btn")) {
    copyNumber(number);
  } else if (button.classList.contains("call-btn")) {
    callService(name, number);
  }
});

function copyNumber(number) {
  navigator.clipboard
    .writeText(number)
    .then(function () {
      copies++;
      copyCount.textContent = copies;
      alert("Copied: " + number);
    })
    .catch(function () {
      alert("Could not copy. Please copy it manually: " + number);
    });
}

function callService(name, number) {
  if (coins < 20) {
    alert("Not enough coins. You need at least 20 coins to make a call.");
    return;
  }

  alert("📞 Calling " + name + " " + number + "...");
  coins -= 20;
  coinCount.textContent = coins;
  addHistory(name, number);
}

function addHistory(name, number) {
  const item = document.createElement("li");

  const info = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = name;
  const phone = document.createElement("small");
  phone.textContent = number;
  info.append(title, phone);

  const time = document.createElement("time");
  time.textContent = new Date().toLocaleTimeString();

  item.append(info, time);
  historyList.prepend(item); // newest call on top
}

document.getElementById("clear-btn").addEventListener("click", function () {
  historyList.innerHTML = "";
});
