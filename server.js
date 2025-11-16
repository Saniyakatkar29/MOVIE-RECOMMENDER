const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const Movie = require("./models/Movie");

const app = express();
app.use(cors());
app.use(express.json());

// Serve frontend files (public folder)
app.use(express.static("public"));

// MongoDB Atlas Connection
mongoose.connect("mongodb+srv://katkarsaniya29_db_user:officialSK@cluster0.mvqvkjj.mongodb.net/moviesDB")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Home route to load frontend
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// CREATE movie
app.post("/movies", async (req, res) => {
    try {
        const movie = await Movie.create(req.body);
        res.json(movie);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// GET all movies
app.get("/movies", async (req, res) => {
    const movies = await Movie.find();
    res.json(movies);
});

// GET movie by ID
app.get("/movies/:id", async (req, res) => {
    const movie = await Movie.findById(req.params.id);
    res.json(movie);
});

// UPDATE movie
app.put("/movies/:id", async (req, res) => {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(movie);
});

// DELETE movie
app.delete("/movies/:id", async (req, res) => {
    await Movie.findByIdAndDelete(req.params.id);
    res.json({ message: "Movie deleted successfully" });
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

