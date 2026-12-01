const snacks = [
  "A single, perfectly ripe banana 🍌",
  "Toast. Just toast. Trust the process. 🍞",
  "Popcorn, eaten one kernel at a time 🍿",
  "A bowl of cereal at an unreasonable hour 🥣",
  "Something spicy you'll regret slightly 🌶️",
  "Pastel de nata, obviously 🥧",
  "Cheese. Any cheese. All the cheese. 🧀",
  "A suspiciously large sandwich 🥪",
  "Dark chocolate, for wisdom 🍫",
  "Leftover pizza, cold, straight from the fridge 🍕",
  "An apple, to keep the doctor guessing 🍎",
  "Noodles, slurped with confidence 🍜",
];

const oracle = document.getElementById("oracle");
const button = document.getElementById("consult");
const countEl = document.getElementById("count");
let count = 0;
let last = -1;

button.addEventListener("click", () => {
  let i;
  do { i = Math.floor(Math.random() * snacks.length); } while (i === last);
  last = i;

  oracle.classList.add("fade");
  setTimeout(() => {
    oracle.textContent = snacks[i];
    oracle.classList.remove("fade");
  }, 250);

  countEl.textContent = ++count;
});

document.getElementById("year").textContent = new Date().getFullYear();
