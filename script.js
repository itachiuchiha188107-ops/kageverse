
const movies = [
  {
    title: "Your Name",
    category: "Anime",
    year: 2016,
    genre: "Romance • Fantasy",
    description: "Two strangers discover a mysterious connection across time.",
    poster: "https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6babgKnONONX.jpg",
    link: "https://www.justwatch.com/in/search?q=Your%20Name"
  },
  {
    title: "A Silent Voice",
    category: "Anime",
    year: 2016,
    genre: "Drama • Anime",
    description: "A moving story about friendship, forgiveness and understanding.",
    poster: "https://image.tmdb.org/t/p/w500/tuFaWiqX0TXoWu7DGNcmX3UW7sT.jpg",
    link: "https://www.justwatch.com/in/search?q=A%20Silent%20Voice"
  },
  {
    title: "Suzume",
    category: "Anime",
    year: 2022,
    genre: "Adventure • Fantasy",
    description: "A journey to close mysterious doors across Japan.",
    poster: "https://image.tmdb.org/t/p/w500/vIeu8WysZrTSFb2uhPViKjX9EcC.jpg",
    link: "https://www.justwatch.com/in/search?q=Suzume"
  },
  {
    title: "Spider-Man: Across the Spider-Verse",
    category: "Hollywood",
    year: 2023,
    genre: "Action • Animation",
    description: "Miles Morales travels through the multiverse.",
    poster: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    link: "https://www.justwatch.com/in/search?q=Across%20the%20Spider-Verse"
  },
  {
    title: "Interstellar",
    category: "Hollywood",
    year: 2014,
    genre: "Sci-Fi • Adventure",
    description: "An exploration of space, time and humanity.",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    link: "https://www.justwatch.com/in/search?q=Interstellar"
  },
  {
    title: "Inception",
    category: "Hollywood",
    year: 2010,
    genre: "Sci-Fi • Thriller",
    description: "A mind-bending mission inside the world of dreams.",
    poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    link: "https://www.justwatch.com/in/search?q=Inception"
  },
  {
    title: "The Dark Knight",
    category: "Hollywood",
    year: 2008,
    genre: "Action • Crime",
    description: "Batman faces one of his greatest challenges.",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    link: "https://www.justwatch.com/in/search?q=The%20Dark%20Knight"
  },
  {
    title: "Avengers: Endgame",
    category: "Hollywood",
    year: 2019,
    genre: "Action • Sci-Fi",
    description: "The Avengers unite for a final battle.",
    poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    link: "https://www.justwatch.com/in/search?q=Avengers%20Endgame"
  },
  {
    title: "3 Idiots",
    category: "Bollywood",
    year: 2009,
    genre: "Comedy • Drama",
    description: "Three friends challenge the pressure of the education system.",
    poster: "https://image.tmdb.org/t/p/w500/66A9MqXOyVFCssoloscw79z8Tew.jpg",
    link: "https://www.justwatch.com/in/search?q=3%20Idiots"
  },
  {
    title: "Dangal",
    category: "Bollywood",
    year: 2016,
    genre: "Drama • Sport",
    description: "A father trains his daughters to become wrestling champions.",
    poster: "https://image.tmdb.org/t/p/w500/cJRPOLEexI7qp2DKtFfCh7YaaUG.jpg",
    link: "https://www.justwatch.com/in/search?q=Dangal"
  },
  {
    title: "Parasite",
    category: "World Cinema",
    year: 2019,
    genre: "Thriller • Drama",
    description: "Two families become connected in an unexpected way.",
    poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    link: "https://www.justwatch.com/in/search?q=Parasite"
  },
  {
    title: "Spirited Away",
    category: "Anime",
    year: 2001,
    genre: "Fantasy • Adventure",
    description: "A young girl enters a mysterious spirit world.",
    poster: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    link: "https://www.justwatch.com/in/search?q=Spirited%20Away"
  }
];

const grid = document.getElementById("movie-grid");
const search = document.getElementById("search");
const empty = document.getElementById("empty");
const resultCount = document.getElementById("result-count");

let activeCategory = "All";

function render() {
  if (!grid) {
    console.error('KAGEVERSE: "movie-grid" element missing in index.html');
    return;
  }

  const query = search ? search.value.toLowerCase().trim() : "";

  const filtered = movies.filter(movie => {
    const matchesCategory =
      activeCategory === "All" ||
      movie.category === activeCategory;

    const matchesSearch =
      movie.title.toLowerCase().includes(query) ||
      movie.genre.toLowerCase().includes(query) ||
      movie.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = filtered.map(movie => `
    <article class="movie-card">
      <a class="movie-poster" href="${movie.link}" target="_blank" rel="noopener noreferrer">
        <img
          src="${movie.poster}"
          alt="${movie.title} poster"
          loading="lazy"
          onerror="this.style.display='none'"
        >
        <span class="movie-year">${movie.year}</span>
      </a>
      <div class="movie-info">
        <span class="movie-category">${movie.category}</span>
        <h3>${movie.title}</h3>
        <p>${movie.genre}</p>
        <a class="movie-button" href="${movie.link}" target="_blank" rel="noopener noreferrer">
          Find legal options ↗
        </a>
      </div>
    </article>
  `).join("");

  if (resultCount) {
    resultCount.textContent = `${filtered.length} TITLES`;
  }

  if (empty) {
    empty.style.display = filtered.length === 0 ? "block" : "none";
  }
}

if (search) {
  search.addEventListener("input", render);
}

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;

    document.querySelectorAll("[data-filter]").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    render();
  });
});

document.querySelectorAll("[data-jump]").forEach(button => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.jump);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

render();
