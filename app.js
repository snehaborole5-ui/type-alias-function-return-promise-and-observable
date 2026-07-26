"use strict";
const cl = console.log;

const websites = [
    { name: "Google", category: "Search Engine", monthlyVisitors: 92, founded: 1998, founder: "Larry Page" },
    { name: "YouTube", category: "Video Sharing", monthlyVisitors: 34, founded: 2005, founder: "Steve Chen" },
    { name: "Facebook", category: "Social Media", monthlyVisitors: 28, founded: 2004, founder: "Mark Zuckerberg" },
    { name: "Wikipedia", category: "Encyclopedia", monthlyVisitors: 15, founded: 2001, founder: "Jimmy Wales" },
    { name: "Amazon", category: "E-commerce", monthlyVisitors: 26, founded: 1994, founder: "Jeff Bezos" }
];


function website() {
    return Promise.resolve(websites);
}
website()
    .then(data => {
    cl(data);
});


const socialMedia = [
    { name: "Instagram", users: 2000, launched: 2010, owner: "Meta", type: "Photo Sharing" },
    { name: "TikTok", users: 1500, launched: 2016, owner: "ByteDance", type: "Video Sharing" },
    { name: "Twitter", users: 436, launched: 2006, owner: "Elon Musk", type: "Microblogging" },
    { name: "LinkedIn", users: 830, launched: 2003, owner: "Microsoft", type: "Professional" },
    { name: "Snapchat", users: 347, launched: 2011, owner: "Snap Inc.", type: "Multimedia" }
];


function socialMda() {
    return Promise.resolve(socialMedia);
}
socialMda()
    .then(data => {
    cl(data);
});


const hotels = [
    { name: "Burj Al Arab", location: "Dubai", stars: 5, rooms: 202, pricePerNight: 1500 },
    { name: "The Plaza", location: "New York", stars: 5, rooms: 282, pricePerNight: 1000 },
    { name: "Ritz Paris", location: "Paris", stars: 5, rooms: 142, pricePerNight: 1200 },
    { name: "Marina Bay Sands", location: "Singapore", stars: 5, rooms: 2561, pricePerNight: 400 },
    { name: "The Savoy", location: "London", stars: 5, rooms: 267, pricePerNight: 800 }
];


function hotel() {
    return Promise.resolve(hotels);
}
hotel()
    .then(data => {
    cl(data);
});


const inventions = [
    { name: "Light Bulb", inventor: "Thomas Edison", year: 1879, impact: "High", category: "Technology" },
    { name: "Telephone", inventor: "Alexander Graham Bell", year: 1876, impact: "High", category: "Communication" },
    { name: "Printing Press", inventor: "Johannes Gutenberg", year: 1440, impact: "High", category: "Technology" },
    { name: "Penicillin", inventor: "Alexander Fleming", year: 1928, impact: "High", category: "Medicine" },
    { name: "Internet", inventor: "Tim Berners-Lee", year: 1989, impact: "High", category: "Technology" }
];


function invites() {
    return Promise.resolve(inventions);
}
invites()
    .then(data => {
    cl(data);
});


const paintings = [
    { title: "Mona Lisa", artist: "Leonardo da Vinci", year: 1503, style: "Renaissance", location: "Louvre" },
    { title: "Starry Night", artist: "Vincent van Gogh", year: 1889, style: "Post-Impressionism", location: "MoMA" },
    { title: "The Persistence of Memory", artist: "Salvador Dalí", year: 1931, style: "Surrealism", location: "MoMA" },
    { title: "Girl with a Pearl Earring", artist: "Johannes Vermeer", year: 1665, style: "Baroque", location: "Mauritshuis" },
    { title: "The Scream", artist: "Edvard Munch", year: 1893, style: "Expressionism", location: "National Gallery" }
];


function paints() {
    return Promise.resolve(paintings);
}
paints()
    .then(data => {
    cl(data);
});


const scientists = [
    { name: "Isaac Newton", field: "Physics", discovery: "Laws of Motion", nationality: "English", era: "17th century" },
    { name: "Galileo Galilei", field: "Astronomy", discovery: "Heliocentrism", nationality: "Italian", era: "16th century" },
    { name: "Charles Darwin", field: "Biology", discovery: "Evolution", nationality: "English", era: "19th century" },
    { name: "Nikola Tesla", field: "Engineering", discovery: "AC Electricity", nationality: "Serbian", era: "19th century" },
    { name: "Marie Curie", field: "Chemistry", discovery: "Radioactivity", nationality: "Polish", era: "20th century" }
];


function scientists1() {
    return Promise.resolve(scientists);
}
scientists1()
    .then(data => cl(data));


const companies = [
    { name: "Apple", industry: "Technology", founded: 1976, founder: "Steve Jobs", revenue: 365 },
    { name: "Amazon", industry: "E-commerce", founded: 1994, founder: "Jeff Bezos", revenue: 386 },
    { name: "Google", industry: "Technology", founded: 1998, founder: "Larry Page", revenue: 182 },
    { name: "Microsoft", industry: "Technology", founded: 1975, founder: "Bill Gates", revenue: 168 },
    { name: "Tesla", industry: "Automotive", founded: 2003, founder: "Elon Musk", revenue: 31 }
];
function companies1() {
    return Promise.resolve(companies);
}
companies1()
    .then(data => cl(data));


const tvShows = [
    { title: "Breaking Bad", genre: "Drama", seasons: 5, episodes: 62, rating: 9.5 },
    { title: "Game of Thrones", genre: "Fantasy", seasons: 8, episodes: 73, rating: 9.3 },
    { title: "Friends", genre: "Comedy", seasons: 10, episodes: 236, rating: 8.9 },
    { title: "Stranger Things", genre: "Sci-Fi", seasons: 4, episodes: 34, rating: 8.7 },
    { title: "The Office", genre: "Comedy", seasons: 9, episodes: 201, rating: 8.9 }
];
function tvShows1() {
    return Promise.resolve(tvShows);
}
tvShows1()
    .then(data => cl(data));


const musicArtists = [
    { name: "The Beatles", genre: "Rock", activeYears: "1960-1970", albums: 13, members: 4 },
    { name: "Michael Jackson", genre: "Pop", activeYears: "1964-2009", albums: 10, awards: 15 },
    { name: "Queen", genre: "Rock", activeYears: "1970-present", albums: 15, members: 4 },
    { name: "Taylor Swift", genre: "Pop", activeYears: "2006-present", albums: 9, awards: 11 },
    { name: "Beyoncé", genre: "R&B", activeYears: "1997-present", albums: 6, awards: 28 }
];


function musicArtists1() {
    return Promise.resolve(musicArtists);
}
musicArtists1()
    .then(data => cl(data));


const videoGames = [
    { title: "The Witcher 3", genre: "RPG", releaseYear: 2015, developer: "CD Projekt Red", rating: 9.7 },
    { title: "Grand Theft Auto V", genre: "Action", releaseYear: 2013, developer: "Rockstar", rating: 9.5 },
    { title: "Red Dead Redemption 2", genre: "Adventure", releaseYear: 2018, developer: "Rockstar", rating: 9.8 },
    { title: "The Legend of Zelda: Breath of the Wild", genre: "Adventure", releaseYear: 2017, developer: "Nintendo", rating: 9.5 },
    { title: "Dark Souls III", genre: "RPG", releaseYear: 2016, developer: "FromSoftware", rating: 9.0 }
];


function videoGames1() {
    return Promise.resolve(videoGames);
}
videoGames1()
    .then(data => cl(data));


const recipes = [
    { name: "Pasta Carbonara", ingredients: ["Pasta", "Eggs", "Cheese", "Bacon"], time: 20, difficulty: "Medium" },
    { name: "Chicken Curry", ingredients: ["Chicken", "Curry paste", "Coconut milk"], time: 45, difficulty: "Easy" },
    { name: "Chocolate Cake", ingredients: ["Flour", "Sugar", "Cocoa", "Eggs"], time: 60, difficulty: "Hard" },
    { name: "Caesar Salad", ingredients: ["Lettuce", "Croutons", "Parmesan", "Dressing"], time: 15, difficulty: "Easy" },
    { name: "Beef Burger", ingredients: ["Beef patty", "Bun", "Lettuce", "Tomato"], time: 25, difficulty: "Easy" }
];


function recipes1() {
    return Promise.resolve(recipes);
}
recipes1()
    .then(data => cl(data));


const superheroes = [
    { name: "Superman", alias: "Clark Kent", powers: ["Flight", "Super strength"], publisher: "DC", debut: 1938 },
    { name: "Batman", alias: "Bruce Wayne", powers: ["Intelligence", "Martial arts"], publisher: "DC", debut: 1939 },
    { name: "Spider-Man", alias: "Peter Parker", powers: ["Wall-crawling", "Spider-sense"], publisher: "Marvel", debut: 1962 },
    { name: "Wonder Woman", alias: "Diana Prince", powers: ["Super strength", "Lasso of truth"], publisher: "DC", debut: 1941 },
    { name: "Iron Man", alias: "Tony Stark", powers: ["Genius intellect", "Powered armor"], publisher: "Marvel", debut: 1963 }
];


function superheroes1() {
    return Promise.resolve(superheroes);
}
superheroes1()
    .then(data => cl(data));


const mobilePhones = [
    { brand: "iPhone", model: "13 Pro", price: 999, os: "iOS", releaseYear: 2021 },
    { brand: "Samsung", model: "Galaxy S21", price: 799, os: "Android", releaseYear: 2021 },
    { brand: "Google", model: "Pixel 6", price: 599, os: "Android", releaseYear: 2021 },
    { brand: "OnePlus", model: "9 Pro", price: 969, os: "Android", releaseYear: 2021 },
    { brand: "Xiaomi", model: "Mi 11", price: 749, os: "Android", releaseYear: 2021 }
];


function mobilePhones1() {
    return Promise.resolve(mobilePhones);
}
mobilePhones1()
    .then(data => cl(data));


const animals = [
    { name: "Lion", habitat: "Savanna", diet: "Carnivore", lifespan: 10, weight: 190 },
    { name: "Elephant", habitat: "Forest", diet: "Herbivore", lifespan: 60, weight: 6000 },
    { name: "Dolphin", habitat: "Ocean", diet: "Carnivore", lifespan: 20, weight: 200 },
    { name: "Eagle", habitat: "Mountains", diet: "Carnivore", lifespan: 20, weight: 6 },
    { name: "Kangaroo", habitat: "Desert", diet: "Herbivore", lifespan: 6, weight: 85 }
];


function animals1() {
    return Promise.resolve(animals);
}
animals1()
    .then(data => cl(data));


const programmingLanguages = [
    { name: "JavaScript", year: 1995, creator: "Brendan Eich", paradigm: "Multi-paradigm", popularity: "High" },
    { name: "Python", year: 1991, creator: "Guido van Rossum", paradigm: "Multi-paradigm", popularity: "High" },
    { name: "Java", year: 1995, creator: "James Gosling", paradigm: "OOP", popularity: "High" },
    { name: "C++", year: 1985, creator: "Bjarne Stroustrup", paradigm: "Multi-paradigm", popularity: "Medium" },
    { name: "Ruby", year: 1995, creator: "Yukihiro Matsumoto", paradigm: "OOP", popularity: "Medium" }
];


function programmingLanguages1() {
    return Promise.resolve(programmingLanguages);
}
programmingLanguages1()
    .then(data => cl(data));


const countries = [
    { name: "Canada", capital: "Ottawa", population: 38000000, language: "English", currency: "CAD" },
    { name: "Japan", capital: "Tokyo", population: 126000000, language: "Japanese", currency: "JPY" },
    { name: "Brazil", capital: "Brasília", population: 213000000, language: "Portuguese", currency: "BRL" },
    { name: "Germany", capital: "Berlin", population: 83000000, language: "German", currency: "EUR" },
    { name: "Australia", capital: "Canberra", population: 25000000, language: "English", currency: "AUD" }
];


function Contries1() {
    return Promise.resolve(countries);
}
Contries1()
    .then(data => cl(data));
const movies = [
    { title: "Inception", director: "Christopher Nolan", year: 2010, rating: 8.8, duration: "148 min" },
    { title: "The Shawshank Redemption", director: "Frank Darabont", year: 1994, rating: 9.3, duration: "142 min" },
    { title: "Pulp Fiction", director: "Quentin Tarantino", year: 1994, rating: 8.9, duration: "154 min" },
    { title: "The Dark Knight", director: "Christopher Nolan", year: 2008, rating: 9.0, duration: "152 min" },
    { title: "Fight Club", director: "David Fincher", year: 1999, rating: 8.8, duration: "139 min" }
];


function movie() {
    return Promise.resolve(movies);
}
movie()
    .then(data => cl(data));
