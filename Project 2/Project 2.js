let accounts = [
  { username: "Naeem", pin: "1234", balance: 500 },
  { username: "Hisham", pin: "5678", balance: 1000 },
  { username: "Jorge", pin: "9999", balance: 1500 }
];

let currentUser = null;

function login() {
  let user = document.getElementById("userName").value;
  let pin = document.getElementById("pin").value;
  let msg = document.getElementById("loginMsg");


  for (let acc of accounts) {
    if (acc.username.toLowerCase() === user.toLowerCase() && acc.pin === pin) {
      currentUser = acc;
      msg.textContent = "";
      document.getElementById("loginScreen").classList.add("hidden");
      document.getElementById("menuScreen").classList.remove("hidden");
      document.getElementById("userName").textContent = currentUser.username;
      updateBalance();
      return;
    }
  }

  msg.textContent = " Invalid username or Pin !";
}


function checkBalance() {
  alert("Your balance is $" + currentUser.balance.toFixed(2));
}


function updateBalance() {
  document.getElementById("balance").textContent =
    "Balance: $" + currentUser.balance.toFixed(2);
}


function showDeposit() {
  hideAll();
  document.getElementById("depositScreen").classList.remove("hidden");
}

function deposit() {
  let amount = parseFloat(document.getElementById("depositAmount").value);
  let msg = document.getElementById("depositMsg");

  if (isNaN(amount) || amount <= 0) {
    msg.textContent = "Enter a valid amount!";
  } else {
    currentUser.balance += amount;
    msg.textContent = "Deposited $" + amount.toFixed(2);
    updateBalance();
  }

  document.getElementById("depositAmount").value = "";
}


function showWithdraw() {
  hideAll();
  document.getElementById("withdrawScreen").classList.remove("hidden");
}

function withdraw() {
  let amount = parseFloat(document.getElementById("withdrawAmount").value);
  let msg = document.getElementById("withdrawMsg");

  if (isNaN(amount) || amount <= 0) {
    msg.textContent = "Enter a valid amount!";
  } else if (amount > currentUser.balance) {
    msg.textContent = "Not enough balance!";
  } else {
    currentUser.balance -= amount;
    msg.textContent = "Withdrew $" + amount.toFixed(2);
    updateBalance();
  }

  document.getElementById("withdrawAmount").value = "";
}


function logout() {
  currentUser = null;
  hideAll();
  document.getElementById("loginScreen").classList.remove("hidden");
}

function backToMenu() {
  hideAll();
  document.getElementById("menuScreen").classList.remove("hidden");
}


function hideAll() {
  let screens = document.querySelectorAll("#menuScreen, #depositScreen, #withdrawScreen");
  for (let s of screens) {
    s.classList.add("hidden");
  }
}
