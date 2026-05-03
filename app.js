const API_URL = "https://api.freeapi.app/api/v1/public/randomjokes";

const container = document.getElementById("jokes");
const loader = document.getElementById("loader");
let allJokes = [];

async function fetchJokes() {
  try {
    const res = await fetch(API_URL);
    const result = await res.json();

    console.log(result); // always check

    allJokes = result?.data?.data || [];

    if (!allJokes.length) {
      loader.innerText = "No jokes found";
      return;
    }

    renderJokes(allJokes);
  } catch (error) {
    loader.innerText = "Failed to load jokes";
  }
}

function renderJokes(jokes) {
  container.innerHTML = "";
  loader.style.display = "none";

  jokes.forEach((j) => {
    const content = j?.content || "No joke";

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <p class="setup">${content}</p>
    `;

    container.appendChild(card);
  });
}

fetchJokes();
