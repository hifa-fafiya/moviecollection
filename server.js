const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

// Import movie data
const movies = require("./data/movies");

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// GET /movies → return all movies
app.get("/movies", (req, res) => {
  res.json(movies);
});

// GET /movies/classics → return only classic movies
app.get("/movies/classics", (req, res) => {
  const classics = movies.filter(movie => movie.isClassic === true);
  res.json(classics);
});

// GET /movies/genres → unique genres + movie count
app.get("/movies/genres", (req, res) => {
  const genreCount = movies.reduce((acc, movie) => {
    acc[movie.genre] = (acc[movie.genre] || 0) + 1;
    return acc;
  }, {});

  const formatted = {
    genres: Object.keys(genreCount).map(genre => ({
      name: genre,
      movieCount: genreCount[genre]
    }))
  };

  res.json(formatted);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
