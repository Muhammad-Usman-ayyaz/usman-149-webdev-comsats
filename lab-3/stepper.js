const minus = document.querySelector("#minus");
const plus = document.querySelector("#plus");
const qty = document.querySelector("#qty");

let count = 1;

const show = () => {
  qty.textContent = count;
  minus.disabled = count === 1;
};

plus.addEventListener("click", () => {
  count++;
  show();
});

minus.addEventListener("click", () => {
  if (count > 1) {
    count--;
    show();
  }
});

show();
