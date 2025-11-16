const mongoose = require("mongoose");

const MovieSchema = new mongoose.Schema({
    title: { type: String, required: true },
    genre: { type: String, required: true },
    imdbRating: { type: Number, default: 0 },
    watched: { type: Boolean, default: false }
});

module.exports = mongoose.model("Movie", MovieSchema);
