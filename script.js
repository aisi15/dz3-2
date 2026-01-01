let counter = 0;
const countN = document.getElementById("counter");
const incBtn = document.getElementById("increment");
const decBtn = document.getElementById("decrement");
incBtn.addEventListener("click", () => {
    counter++;
    countN.textContent = counter;
    countN.style.color = "green";
});

decBtn.addEventListener("click", () => {
    if (counter > 0) {
        counter--;
        countN.textContent = counter;
        countN.style.color = "red";
    }
}); // задание 1



const colorInp = document.getElementById("colorInput");

colorInp.addEventListener("input", () => {
  const color = colorInp.value;

  
  const check = document.createElement("div");
  check.style.color = color;

  if (check.style.color !== "") {
    document.body.style.backgroundColor = color;
  } else {
    document.body.style.backgroundColor = "white";
  }
}); // 2 задание


const box = document.getElementById("box");

box.addEventListener("mousemove", function (event) {
  const rect = box.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  console.clear()
  console.log("X:", Math.floor(x), "Y:", Math.floor(y));
}); // 3 