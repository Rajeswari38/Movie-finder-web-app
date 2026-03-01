async function searchMovie() {

    let movieName = document.getElementById("movieInput").value;

    if (movieName === "") {
        alert("Please enter movie name");
        return;
    }

    let apiKey = "b315f5de"; // Replace with your API key

    let url = `https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`;

    let response = await fetch(url);
    let data = await response.json();

    if (data.Response === "False") {
        document.getElementById("movieResult").innerHTML = "Movie not found!";
        return;
    }

    document.getElementById("movieResult").innerHTML = `
        <h3>${data.Title}</h3>
        <img src="${data.Poster}">
        <p><strong>Year:</strong> ${data.Year}</p>
        <p><strong>Genre:</strong> ${data.Genre}</p>
        <p><strong>IMDB Rating:</strong> ${data.imdbRating}</p>
        <p><strong>Plot:</strong> ${data.Plot}</p>
    `;
}