let jokeBtn = document.getElementById("jokeBtn");
let jokeText = document.getElementById("jokeText");
let spinner = document.getElementById("spinner");

let url = "https://apis.ccbp.in/jokes/random";

jokeBtn.addEventListener("click", function () {
  // show loader
  spinner.classList.remove("d-none");
  jokeText.textContent = "";

  fetch(url)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      // hide loader
      spinner.classList.add("d-none");

      // set joke text from key "value"
      jokeText.textContent = data.value;
    })
    .catch(function () {
      spinner.classList.add("d-none");
      jokeText.textContent = "Failed to load joke. Please try again.";
    });
});
