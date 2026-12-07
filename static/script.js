
const searchForm = document.getElementById("searchForm");
const movieInput = document.getElementById("movieInput");
const searchButton = document.getElementById("searchButton");

const resultsSection = document.getElementById("resultsSection");
const movieGrid = document.getElementById("movieGrid");
const resultDescription = document.getElementById("resultDescription");
const resultCount = document.getElementById("resultCount");

const emptyState = document.getElementById("emptyState");
const loader = document.getElementById("loader");
const errorMessage = document.getElementById("errorMessage");


searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const movie = movieInput.value.trim();

    if (!movie) {
        showError("Please enter a movie name.");
        return;
    }

    showLoading(true);

    try {
        const response = await fetch("/api/recommend", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ movie: movie })
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Something went wrong.");
        }

        displayMovies(data.recommendations, data.searched_movie);

    } catch (error) {
        resultsSection.classList.add("hidden");
        showError(error.message);
    } finally {
        showLoading(false);
    }
});


function displayMovies(movies, searchedMovie) {

    movieGrid.innerHTML = "";

    resultDescription.textContent =
        `Movies similar to "${searchedMovie}"`;

    resultCount.textContent =
        `${movies.length} MOVIES`;

    movies.forEach((movie, index) => {

        const card = document.createElement("article");
        card.className = "movie-card";

        const top = document.createElement("div");
        top.className = "movie-top";

        const info = document.createElement("div");

        const number = document.createElement("div");
        number.className = "movie-number";
        number.textContent = `MATCH #${String(index + 1).padStart(2, "0")}`;

        const title = document.createElement("h3");
        title.textContent = movie.title;

        const genres = document.createElement("p");
        genres.className = "genres";
        genres.textContent = movie.genres.replaceAll("|", " · ");

        info.append(number, title);
        top.append(info);

        const score = document.createElement("div");
        score.className = "score";
        score.textContent = `${(movie.score * 100).toFixed(1)}% match`;

        top.append(score);

        const meta = document.createElement("div");
        meta.className = "movie-meta";

        const rating = document.createElement("div");
        rating.textContent = `★ ${movie.rating.toFixed(2)} `;
        const ratingLabel = document.createElement("span");
        ratingLabel.textContent = "rating";
        rating.append(ratingLabel);

        const votes = document.createElement("div");
        votes.textContent = `${movie.rating_count} `;
        const votesLabel = document.createElement("span");
        votesLabel.textContent = "ratings";
        votes.append(votesLabel);

        meta.append(rating, votes);
        card.append(top, genres, meta);

        movieGrid.appendChild(card);
    });

    resultsSection.classList.remove("hidden");
    emptyState.classList.add("hidden");
    errorMessage.classList.add("hidden");

    resultsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


function showLoading(isLoading) {
    loader.classList.toggle("hidden", !isLoading);
    searchButton.disabled = isLoading;
    searchButton.textContent = isLoading ? "Searching..." : "Discover →";

    if (isLoading) {
        resultsSection.classList.add("hidden");
        emptyState.classList.add("hidden");
        errorMessage.classList.add("hidden");
    }
}


function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove("hidden");
    emptyState.classList.add("hidden");
}
