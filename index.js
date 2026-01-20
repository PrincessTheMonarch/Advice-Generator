const adviceIdEl = document.getElementById("advice-id");
const adviceTextEl = document.getElementById("advice-text");
const diceBtn = document.getElementById("dice-btn");

async function getAdvice() {
  try {
    const response = await fetch("https://api.adviceslip.com/advice", {
      cache: "no-cache"
    });
    const data = await response.json();

    adviceIdEl.textContent = data.slip.id;
    adviceTextEl.textContent = `“${data.slip.advice}”`;
  } catch (error) {
    adviceTextEl.textContent = "Failed to load advice. Try again.";
  }
}

diceBtn.addEventListener("click", getAdvice);
