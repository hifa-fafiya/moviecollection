const output = document.getElementById("output");

function fetchAllMovies() {
  fetch("/movies")
    .then(res => res.json())
    .then(displayMovies)
    .catch(() => output.innerHTML = "Error fetching movies");
}

function fetchClassicMovies() {
  fetch("/movies/classics")
    .then(res => res.json())
    .then(displayMovies)
    .catch(() => output.innerHTML = "Error fetching classic movies");
}

function fetchGenres() {
  fetch("/movies/genres")
    .then(res => res.json())
    .then(data => {
      output.innerHTML = "<h2>Genres</h2>";
      data.genres.forEach(g => {
        output.innerHTML += `
          <div class="movie">
            <strong>${g.name}</strong> - ${g.movieCount} movies
          </div>
        `;
      });
    })
    .catch(() => output.innerHTML = "Error fetching genres");
}

function displayMovies(movies) {
  output.innerHTML = "";
  movies.forEach(movie => {
    output.innerHTML += `
      <div class="movie ${movie.isClassic ? 'classic' : ''}">
        <h3>${movie.title} ${movie.isClassic ? '<span class="badge">Classic</span>' : ''}</h3>
        <p><strong>Genre:</strong> ${movie.genre}</p>
        <p><strong>Release Year:</strong> ${movie.releaseYear}</p>
        <p><strong>Director:</strong> ${movie.director}</p>
      </div>
    `;
  });
}
