const form = document.getElementById("search-form");
const input = document.getElementById("word-input");

const wordEl = document.getElementById("word");
const phoneticEl = document.getElementById("phonetic");
const definitionEl = document.getElementById("definition");
const exampleEl = document.getElementById("example");
const audioEl = document.getElementById("audio");
const errorEl = document.getElementById("error-message");
const result = document.getElementById("result");
// Handle form submission
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const word = input.value.trim();

  if (!word) {
    errorEl.textContent = "Please enter a word.";
    result.style.display = "none";
    return;
  }

  fetchWord(word);
});
// Fetch data from API
async function fetchWord(word) {
  try {
    errorEl.textContent = "";

    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    );

    if (!response.ok) {
      throw new Error("Word not found");
    }

    const data = await response.json();

    displayWord(data);

  } catch (error) {
    errorEl.textContent = "Word not found. Try another word.";
    result.style.display = "none";
  }
}
// Display data on the page
function displayWord(data) {
  const wordData = data[0];

  wordEl.textContent = wordData.word;

  phoneticEl.textContent = wordData.phonetic || "";

  definitionEl.textContent =
    wordData.meanings[0].definitions[0].definition;

  exampleEl.textContent =
    wordData.meanings[0].definitions[0].example || "No example available.";

  // Audio (if available)
  const audio = wordData.phonetics.find(p => p.audio);

  if (audio && audio.audio) {
    audioEl.src = audio.audio;
  } else {
    audioEl.src = "";
  }

  result.style.display = "block";
}
