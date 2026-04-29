var express = require('express');
var router = express.Router();
var Movie = require('../models/movieModel');
router.get('/', function (req, res, next) {
    addMovies()
    createManyMovies()
    deleteMovies()
    res.json({success: true});
});

const addMovies = async () => {
    const newMovie = await Movie.create({
        title: "Avatar",
        director: "James Cameron",
        releaseYear: 2009,
        genre: "Action",
        imdbRating: 7.9,
        isAvailable: true,
        id: 1
    })
    console.log(newMovie)
};

const createManyMovies = async () => {
    const moviesArray = [
        {
            title: "American Psycho",
            director: "Mary Harron",
            releaseYear: 2000,
            genre: "Crime",
            imdbRating: 7.6,
            isAvailable: true,
            id: 2
        },
        {
            title: "Galaxy Quest",
            director: "Mark Johnson",
            releaseYear: 2001,
            genre: "Sci-Fi",
            imdbRating: 7.4,
            isAvailable: true,
            id: 3
        }
    ];


    const newMovies = await Movie.create(moviesArray);
    console.log('დაემატა ბევრი მომხმარებელი:', newMovies);
};

const deleteMovies = async (movieId) => {

    const result = await Movie.deleteOne({_id: movieId});

    if (result.deletedCount  === 0) {
        console.log('მომხმარებელი ამ ID-ით ვერ მოიძებნა დასაშლელად.');
    } else {
        console.log('მომხმარებელი წარმატებით წაიშალა!');
    }
};

module.exports = router;
