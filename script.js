//Movie Spinner - Javascript

//The Collection
let movies = JSON.parse(localStorage.getItem("movies")) || [];

//Get HTML elements
const movieInput = document.getElementById("movieInput");
const addMovieBtn = document.getElementById("addMovieBtn");
const movieList = document.getElementById("movieList");

//Add A Movie
function addMovie() 
{
    const movieName = movieInput.value.trim();

    //Dont allow empty
    if(movieName === "")
    {
        return;
    }

    //Add movie to the collection
    movies.push(movieName);

    localStorage.setItem("movies", JSON.stringify(movies));

    //Clear input
    movieInput.value = "";

    //Update display
    displayMovies();
}

//Display Movies
function displayMovies()
{
     movieList.innerHTML = "";

        movies.forEach((movie, index) => 
        {

            const movieItem = document.createElement("div");
            movieItem.classList.add("movie-item");

            movieItem.innerHTML = `
            <span>${movie}</span>
            <button onclick="removeMovie(${index})">×</button>
            `;

            movieList.appendChild(movieItem);
        });
    buildWheel();
}

//Remove a Movie
function removeMovie(index) 
{
    movies.splice(index, 1);

    localStorage.setItem("movies", JSON.stringify(movies));

    displayMovies();
}

//Button Event
addMovieBtn.addEventListener("click", addMovie);

//Enter Key Support
movieInput.addEventListener("keydown", function(event) 
{
    if (event.key === "Enter") {
        addMovie();
    }
});

// SPINNER FUNCTIONALITY

const spinBtn = document.getElementById("spinBtn");
const spinnerWheel = document.getElementById("spinnerWheel");
const winnerDisplay = document.getElementById("winner");
const wheelSlices = document.getElementById("wheelSlices");

let currentRotation = 0;

const wheelColors = [
    "#ff0000",
    "#ffee00",
    "#00ff0d",
    "#ff9100",
    "#1100ff",
    "#e100ff",
    "#0084ff",
    "#7700ff",
    "#00ffaa"
];

// BUILD THE WHEEL
function buildWheel() {

    wheelSlices.innerHTML = "";

    if (movies.length === 0) {
        spinnerWheel.style.background = "#292932";
        return;
    }

    const sliceAngle = 360 / movies.length;

    // Create the colored wheel sections
    const gradientStops = movies.map((movie, index) => {
        const start = index * sliceAngle;
        const end = (index + 1) * sliceAngle;
        const color = wheelColors[index % wheelColors.length];

        return `${color} ${start}deg ${end}deg`;
    });

    spinnerWheel.style.background =
        `conic-gradient(from 0deg, ${gradientStops.join(", ")})`;

    // Add movie titles
    movies.forEach((movie, index) => {

        const angle = index * sliceAngle + sliceAngle / 2;

        const label = document.createElement("div");
        label.classList.add("wheel-label");

        label.textContent = movie;

        label.style.transform =
            `translate(-50%, -50%) rotate(${angle}deg) translateY(-90px) rotate(${-angle}deg)`;

        wheelSlices.appendChild(label);
    });
}

// SPIN THE WHEEL
function spinWheel() {

    if (movies.length === 0) {
        winnerDisplay.textContent = "Add some movies first!";
        return;
    }

    if (movies.length === 1) {
        winnerDisplay.textContent =
            `TONIGHT'S MOVIE: ${movies[0]}`;
        return;
    }

    spinBtn.disabled = true;

    winnerDisplay.textContent = "The suspense is killing us...";

    // Select the winning movie
    const randomIndex = Math.floor(Math.random() * movies.length);
    const selectedMovie = movies[randomIndex];

    const sliceAngle = 360 / movies.length;
    const selectedAngle = randomIndex * sliceAngle + sliceAngle / 2;

    // Calculate the rotation needed to land on the winner
    const currentMod = ((currentRotation % 360) + 360) % 360;

    const alignment =
        ((360 - selectedAngle - currentMod) % 360 + 360) % 360;

    // Add five full rotations
    currentRotation += 1800 + alignment;

    spinnerWheel.style.transform =
        `rotate(${currentRotation}deg)`;

    // Announce the winner after the animation
    setTimeout(() => {

        winnerDisplay.textContent =
            `TONIGHT'S MOVIE: ${selectedMovie}`;

        spinBtn.disabled = false;

    }, 5000);
}

// SPIN BUTTON EVENT
spinBtn.addEventListener("click", spinWheel);

// Load saved movies when the app opens
displayMovies();

// REGISTER SERVICE WORKER

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js");
    });
}