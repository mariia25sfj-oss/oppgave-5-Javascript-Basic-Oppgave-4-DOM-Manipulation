// Movie database
const movies = {
    action: ["Mad Max", "John Wick", "The Dark Knight", "Gladiator"],
    comedy: ["The Mask", "Superbad", "Home Alone", "The Hangover"],
    fantasy: ["Harry Potter", "Lord of the Rings", "Avatar", "Narnia"]
};

const result = document.getElementById("result");
const watchlist = document.getElementById("watchlist");
const emptyMsg = document.getElementById("emptyMsg");

document.getElementById("pickBtn").addEventListener("click", pickMovie);
document.getElementById("clearBtn").addEventListener("click", clearList);

// pick random movie
function pickMovie() {
    const genre = document.getElementById("genre").value;
    const list = movies[genre];

    const randomIndex = Math.floor(Math.random() * list.length);
    const movie = list[randomIndex];

    showMovie(movie);
}

// show movie card
function showMovie(movie) {
    result.innerHTML = "";

    const card = document.createElement("div");
    card.className = "movie-card";

    const title = document.createElement("h3");
    title.textContent = movie;

    const saveBtn = document.createElement("button");
    saveBtn.textContent = "Add to Watchlist";
    saveBtn.onclick = () => saveMovie(movie);

    card.appendChild(title);
    card.appendChild(saveBtn);
    result.appendChild(card);
}

// save movie to list
function saveMovie(movie) {
    emptyMsg.style.display = "none";

    const card = document.createElement("div");
    card.className = "movie-card";

    const title = document.createElement("h3");
    title.textContent = movie;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.className = "remove-btn";
    removeBtn.onclick = () => {
        card.remove();
        checkEmpty();
    };

    card.appendChild(title);
    card.appendChild(removeBtn);
    watchlist.appendChild(card);
}

// clear watchlist
function clearList() {
    watchlist.innerHTML = "";
    checkEmpty();
}

// show empty message
function checkEmpty() {
    emptyMsg.style.display = watchlist.children.length === 0 ? "block" : "none";
}

// This webpage lets the user pick a random movie by genre and save it to a watchlist.
// The project demonstrates DOM manipulation, arrays, loops, conditions, and dynamic element creation in JavaScript.