// 1. Find the six screens once, after the browser has read the HTML.
const screens = document.querySelectorAll("main > section");
const welcome = document.querySelector("#welcome");
const library = document.querySelector("#library");
const form = document.querySelector("#notes-form");
let currentScreen = "home";
let sampleLoaded = false;

// 2. Show one section. Hiding a section keeps its contents in memory.
function showScreen() {
  // "#quiz" becomes "quiz". Only accept IDs belonging to our screens.
  let destination = window.location.hash.slice(1);
  if (destination === "library") {
    destination = "home";
  }
  if (!Array.from(screens).some(screen => screen.id === destination)) {
    destination = "home";
  }

  if (currentScreen === "editor" && destination !== "editor") {
    if (hasDraft() && !window.confirm("Discard your unsaved notes?")) {
      // Stay in the editor even if the student used the browser Back button.
      history.pushState(null, "", "#editor");
      return;
    }
    form.reset();
  }

  currentScreen = destination;
  for (const screen of screens) {
    screen.hidden = screen.id !== currentScreen;
  }

  // The welcome message and sample library are two versions of My notes.
  if (window.location.hash === "#library") {
    sampleLoaded = true;
  }
  welcome.hidden = sampleLoaded;
  library.hidden = !sampleLoaded;

  // Give keyboard users a starting point on the newly visible screen.
  const heading = document.getElementById(currentScreen + "-title");
  document.title = heading.textContent + " | Study Sprint";
  heading.tabIndex = -1;
  heading.focus();
  window.scrollTo(0, 0);
}

// 3. Check both fields before discarding anything.
function hasDraft() {
  return document.querySelector("#set-name").value !== "" ||
    document.querySelector("#notes").value !== "";
}

window.addEventListener("beforeunload", function (event) {
  if (hasDraft()) {
    event.preventDefault();
    event.returnValue = true;
  }
});

// 4. These buttons open fixed examples until we build real study rounds.
const cardsButton = document.querySelector("#open-cards");
const quizButton = document.querySelector("#open-quiz");

function updateButtons() {
  const noSelection = library.querySelector("input:checked") === null;
  cardsButton.disabled = noSelection;
  quizButton.disabled = noSelection;
}

library.addEventListener("change", updateButtons);
cardsButton.addEventListener("click", function () {
  window.location.hash = "cards";
});
quizButton.addEventListener("click", function () {
  window.location.hash = "quiz";
});

// 5. Listen for link clicks and Back/Forward, then run once on page load.
window.addEventListener("hashchange", showScreen);
updateButtons();
showScreen();
