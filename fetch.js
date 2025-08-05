function searchMovie() {
  const moviename = document.getElementById("moviename").value;

  const api = new XMLHttpRequest();
  api.open("GET", `https://www.omdbapi.com/?apikey=fa1c9c03&t=${moviename}`);
  api.send();

  api.onreadystatechange = () => {
    if (api.readyState === 4 && api.status >= 200 && api.status < 300) {
      const data = JSON.parse(api.responseText);

      if (data.Response === "True") {
        document.getElementById("result").innerHTML = `
          <h3>${data.Title} (${data.Year})</h3>
          <p><strong>Director:</strong> ${data.Director}</p>
          <p><strong>Genre:</strong> ${data.Genre}</p>
          <p><strong>Plot:</strong> ${data.Plot}</p>
          <img src="${data.Poster}" alt="${data.Title}" width="200">
        `;
      } else {
        document.getElementById("result").innerHTML = `<p>Movie not found.</p>`;
      }
    }
  };
}
