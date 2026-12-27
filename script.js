// ---------- 1. DATA: every pitha in one list ----------
// To add a new pitha, copy one line and change the words.
const pithas = [
  { id: 1, name: "Bhapa",       type: "steamed", price: 30, image: "images/bhapa.jpg",       about: "Coconut and gur inside" },
  { id: 2, name: "Chitoi",      type: "steamed", price: 20, image: "images/chitoi.jpg",      about: "Soft, plain, good with bhorta" },
  { id: 3, name: "Puli",        type: "steamed", price: 25, image: "images/puli.jpg",        about: "Half moons filled with coconut" },
  { id: 4, name: "Patishapta",  type: "fried",   price: 40, image: "images/patishapta.jpg",  about: "Thin rolls with kheer" },
  { id: 5, name: "Nokshi",      type: "fried",   price: 50, image: "images/nokshi.jpg",      about: "Hand-cut patterns, crisp edges" },
  { id: 6, name: "Taler Bora",  type: "fried", price: 25, image: "images/taler.jpg",         about: "Sweet palm fruit, fried golden" },
  { id: 7, name: "Dudh Chitoi", type: "milk",    price: 60, image: "images/dudh-chitoi.jpg", about: "Chitoi soaked in sweet milk" },
  { id: 8, name: "Dudh Puli",   type: "milk",    price: 60, image: "images/dudh-puli.jpg",   about: "Puli in thick milk and gur" }
];

// The order starts empty. It will look like { 1: 2, 5: 1 }
// which means: two of pitha 1, and one of pitha 5.
let order = {};


// ---------- 2. SHOW THE MENU ----------
function showMenu(type) {
  const box = document.getElementById("menu-list");
  box.innerHTML = "";                       // clear the old cards

  for (const pitha of pithas) {
    if (type !== "all" && pitha.type !== type) {
      continue;                             // wrong type, skip it
    }
    box.innerHTML += `
      <article class="card">
        <img src="${pitha.image}" alt="${pitha.name} pitha">
        <h3>${pitha.name}</h3>
        <p>${pitha.about}</p>
        <div class="card-bottom">
          <span class="price">৳${pitha.price}</span>
          <button class="add" data-id="${pitha.id}" aria-label="Add ${pitha.name}">Add</button>
        </div>
      </article>`;
  }
}


// ---------- 3. FILTER BUTTONS ----------
const filterButtons = document.querySelectorAll(".filter");

for (const button of filterButtons) {
  button.addEventListener("click", function () {
    for (const other of filterButtons) {
      other.classList.remove("active");     // turn all buttons off
    }
    button.classList.add("active");         // turn this one on
    showMenu(button.dataset.type);
  });
}


// ---------- 4. ADD AND REMOVE ----------
document.getElementById("menu-list").addEventListener("click", function (event) {
  if (event.target.classList.contains("add")) {
    const id = event.target.dataset.id;
    order[id] = (order[id] || 0) + 1;       // first time 0 + 1, then + 1 again
    showOrder();
  }
});

document.getElementById("order-items").addEventListener("click", function (event) {
  if (event.target.classList.contains("remove")) {
    const id = event.target.dataset.id;
    order[id] = order[id] - 1;
    if (order[id] === 0) {
      delete order[id];
    }
    showOrder();
  }
});


// ---------- 5. SHOW THE ORDER AND THE TOTAL ----------
function showOrder() {
  const list = document.getElementById("order-items");
  let total = 0;
  let count = 0;
  list.innerHTML = "";

  for (const pitha of pithas) {
    const quantity = order[pitha.id];
    if (!quantity) {
      continue;                             // not in the order, skip it
    }
    total = total + pitha.price * quantity;
    count = count + quantity;
    list.innerHTML += `
      <li>
        <span>${pitha.name} × ${quantity}</span>
        <span>৳${pitha.price * quantity}
          <button class="remove" data-id="${pitha.id}" aria-label="Remove one ${pitha.name}">Remove</button>
        </span>
      </li>`;
  }

  if (count === 0) {
    list.innerHTML = "<li>Nothing yet. Add a pitha from the menu.</li>";
  }

  document.getElementById("total").textContent = total;
  document.getElementById("count").textContent = count;
}


// ---------- 6. CHECK THE FORM ----------
const form = document.getElementById("order-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();                   // stop the page from reloading

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();

  if (Object.keys(order).length === 0) {
    showMessage("Please add at least one pitha first.", "error");
  } else if (name === "") {
    showMessage("Please write your name.", "error");
  } else if (!/^01[3-9][0-9]{8}$/.test(phone)) {
    showMessage("Please write an 11-digit number that starts with 01.", "error");
  } else if (address === "") {
    showMessage("Please write your address.", "error");
  } else {
    showMessage("Order has been placed successfully! Thank you,"+ name + ".", "success");
    order = {};
    showOrder();
    form.reset();
  }
});

function showMessage(text, type) {
  const message = document.getElementById("message");
  message.textContent = text;
  message.className = type;                 // "error" is red, "success" is green
}


// ---------- 7. START ----------
showMenu("all");
showOrder();
