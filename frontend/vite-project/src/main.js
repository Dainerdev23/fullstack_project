const API = "http://localhost:3000/movies";

const movieList = document.getElementById("movieList");
const saveBtn = document.getElementById("saveBtn");

const titleInput = document.getElementById("title");
const yearInput = document.getElementById("year");
const genderInput = document.getElementById("gender");

let editId = null;

async function getMovies() {
  const res = await fetch(API);
  const data = await res.json();

  movieList.innerHTML = "";

  data.forEach((movie) => {
    const li = document.createElement("li");

    li.className = "flex justify-between items-center bg-gray-200 p-2 rounded";

    li.innerHTML = `
      <span>${movie.title} (${movie.year}) - ${movie.gender}</span>
      <div class="space-x-2">
        <button onclick="editMovie(${movie.id}, '${movie.title}', ${movie.year}, '${movie.gender}')"
          class="bg-yellow-400 px-2 rounded">
          Edit
        </button>
        <button onclick="deleteMovie(${movie.id})"
          class="bg-red-500 text-white px-2 rounded">
          Delete
        </button>
      </div>
    `;

    movieList.appendChild(li);
  });
}

saveBtn.addEventListener("click", async () => {
  const movie = {
    title: titleInput.value,
    year: yearInput.value,
    gender: genderInput.value,
  };

  if (editId) {
    await fetch(`${API}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(movie),
    });
    editId = null;
  } else {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(movie),
    });
  }

  titleInput.value = "";
  yearInput.value = "";
  genderInput.value = "";

  getMovies();
});

async function deleteMovie(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE",
  });

  getMovies();
}

function editMovie(id, title, year, gender) {
  titleInput.value = title;
  yearInput.value = year;
  genderInput.value = gender;

  editId = id;
}

getMovies();

window.deleteMovie = deleteMovie;
window.editMovie = editMovie;
