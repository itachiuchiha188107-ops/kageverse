
// KAGEVERSE - Movie Catalogue
const movies = [
 {id:1,title:"Your Name",category:"Anime",year:2016,genre:"Romance · Fantasy",rating:"8.4",symbol:"君",poster:"linear-gradient(145deg,#ef9d70,#653c80 55%,#17142c)",description:"Two teenagers discover a mysterious connection that crosses time and distance.",trailer:"https://www.youtube.com/results?search_query=Your+Name+official+trailer",download:"https://archive.org/search?query=Your%20Name%20movie",note:"No verified free authorized download is listed. Check rights and availability before downloading."},
 {id:2,title:"Spirited Away",category:"Anime",year:2001,genre:"Adventure · Fantasy",rating:"8.6",symbol:"千",poster:"linear-gradient(145deg,#5e9a85,#294f59 55%,#151a2a)",description:"A young girl enters a mysterious world of spirits and must find her way home.",trailer:"https://www.youtube.com/results?search_query=Spirited+Away+official+trailer",download:"https://www.justwatch.com/",note:"Use official distributors or licensed platforms."},
 {id:3,title:"Akira",category:"Anime",year:1988,genre:"Sci-Fi · Action",rating:"8.0",symbol:"ア",poster:"linear-gradient(145deg,#d84b38,#6a1f32 60%,#15101c)",description:"A landmark cyberpunk anime set in a sprawling futuristic city.",trailer:"https://www.youtube.com/results?search_query=Akira+1988+official+trailer",download:"https://www.justwatch.com/",note:"Official availability varies by region."},
 {id:4,title:"The Dark Knight",category:"Hollywood",year:2008,genre:"Action · Crime",rating:"9.0",symbol:"♞",poster:"linear-gradient(145deg,#8b8b87,#30313a 55%,#101018)",description:"Gotham faces a new threat that tests its hero and its citizens.",trailer:"https://www.youtube.com/results?search_query=The+Dark+Knight+official+trailer",download:"https://www.justwatch.com/",note:"Use licensed digital stores or platforms."},
 {id:5,title:"Interstellar",category:"Hollywood",year:2014,genre:"Sci-Fi · Drama",rating:"8.7",symbol:"✧",poster:"linear-gradient(145deg,#b17b52,#3a456a 60%,#101322)",description:"A team travels beyond familiar frontiers in a search for humanity's future.",trailer:"https://www.youtube.com/results?search_query=Interstellar+official+trailer",download:"https://www.justwatch.com/",note:"Official viewing and purchase options depend on your country."},
 {id:6,title:"Spider-Man: Into the Spider-Verse",category:"Hollywood",year:2018,genre:"Animation · Action",rating:"8.4",symbol:"蜘蛛",poster:"linear-gradient(145deg,#e24e5a,#493c9b 60%,#101126)",description:"Miles Morales discovers what it means to be Spider-Man across dimensions.",trailer:"https://www.youtube.com/results?search_query=Into+the+Spider-Verse+official+trailer",download:"https://www.justwatch.com/",note:"Use authorized digital purchase or download options."},
 {id:7,title:"3 Idiots",category:"Bollywood",year:2009,genre:"Comedy · Drama",rating:"8.4",symbol:"तीन",poster:"linear-gradient(145deg,#df9b46,#3b796b 60%,#151d24)",description:"Three friends navigate college, ambition and the meaning of success.",trailer:"https://www.youtube.com/results?search_query=3+Idiots+official+trailer",download:"https://www.justwatch.com/",note:"Check licensed platforms for official availability."},
 {id:8,title:"Dangal",category:"Bollywood",year:2016,genre:"Drama · Sport",rating:"8.3",symbol:"दंगल",poster:"linear-gradient(145deg,#c58d4c,#66513d 60%,#1d1715)",description:"A former wrestler trains his daughters to compete at the highest level.",trailer:"https://www.youtube.com/results?search_query=Dangal+official+trailer",download:"https://www.justwatch.com/",note:"Use authorized platforms and stores."},
 {id:9,title:"RRR",category:"Bollywood",year:2022,genre:"Action · Drama",rating:"7.8",symbol:"RRR",poster:"linear-gradient(145deg,#d87c3f,#8b3431 60%,#24151a)",description:"An epic action drama about friendship, courage and rebellion.",trailer:"https://www.youtube.com/results?search_query=RRR+official+trailer",download:"https://www.justwatch.com/",note:"Official digital availability varies by region."},
 {id:10,title:"Parasite",category:"World",year:2019,genre:"Thriller · Drama",rating:"8.5",symbol:"기생",poster:"linear-gradient(145deg,#9bb39b,#3f665a 60%,#111c1a)",description:"A darkly comic thriller about two families from sharply different worlds.",trailer:"https://www.youtube.com/results?search_query=Parasite+2019+official+trailer",download:"https://www.justwatch.com/",note:"Check official licensed sources."},
 {id:11,title:"Amélie",category:"World",year:2001,genre:"Romance · Comedy",rating:"8.3",symbol:"A",poster:"linear-gradient(145deg,#c95a42,#456a45 60%,#17251e)",description:"A shy Parisian decides to make small, joyful changes in the lives around her.",trailer:"https://www.youtube.com/results?search_query=Amelie+official+trailer",download:"https://www.justwatch.com/",note:"Check licensed sources for your region."},
 {id:12,title:"The General",category:"World",year:1926,genre:"Silent · Comedy",rating:"8.1",symbol:"1926",poster:"linear-gradient(145deg,#aaa18c,#55515a 60%,#191820)",description:"A silent-era comedy following a train engineer during the American Civil War. Copyright status varies by country and version.",trailer:"https://www.youtube.com/results?search_query=The+General+1926+Buster+Keaton+film",download:"https://archive.org/search?query=The%20General%201926%20Buster%20Keaton",note:"Verify the specific item's rights statement and your local law before downloading."}
];

const grid = document.getElementById("movie-grid");
const search = document.getElementById("search");
const empty = document.getElementById("empty");
const modal = document.getElementById("modal");

let active = "All";

function card(m) {
 return `<article class="movie-card" data-id="${m.id}" tabindex="0" role="button" aria-label="View ${m.title}">
 <div class="poster" style="--poster:${m.poster}">
 <span class="poster-symbol">${m.symbol}</span>
 <span class="poster-tag">${m.category.toUpperCase()}</span>
 </div>
 <div class="card-info">
 <h3>${m.title}</h3>
 <div class="card-meta">${m.year} · ${m.genre}</div>
 <div class="card-bottom">
 <span class="rating">★ ${m.rating}</span>
 <span class="details-hint">VIEW DETAILS ↗</span>
 </div>
 </div>
 </article>`;
}

function render() {
 const q = search.value.toLowerCase().trim();
 const list = movies.filter(m =>
  (active === "All" || m.category === active) &&
  `${m.title} ${m.genre} ${m.year} ${m.category}`.toLowerCase().includes(q)
 );

 grid.innerHTML = list.map(card).join("");
 document.getElementById("result-count").textContent = `${list.length} TITLES`;
 empty.hidden = list.length !== 0;
}

document.getElementById("filters").addEventListener("click", e => {
 const b = e.target.closest("button[data-filter]");
 if (!b) return;
 active = b.dataset.filter;
 document.querySelectorAll(".filter").forEach(x =>
  x.classList.toggle("active", x === b)
 );
 render();
});

search.addEventListener("input", render);

document.querySelectorAll("[data-jump]").forEach(b => {
 b.addEventListener("click", () => {
  active = b.dataset.jump;
  document.querySelectorAll(".filter").forEach(x =>
   x.classList.toggle("active", x.dataset.filter === active)
  );
  render();
  document.getElementById("discover").scrollIntoView();
 });
});

function openMovie(id) {
 const m = movies.find(x => x.id === Number(id));
 if (!m) return;

 document.getElementById("modal-poster").style.setProperty("--poster", m.poster);
 document.getElementById("modal-symbol").textContent = m.symbol;
 document.getElementById("modal-category").textContent = m.category.toUpperCase();
 document.getElementById("modal-title").textContent = m.title;
 document.getElementById("modal-meta").textContent = `${m.year} · ${m.genre} · ★ ${m.rating}`;
 document.getElementById("modal-description").textContent = m.description;
 document.getElementById("trailer").href = m.trailer;
 document.getElementById("download").href = m.download;
 document.getElementById("legal-note").textContent = m.note;
 document.getElementById("download").textContent =
  m.id === 12 ? "Find public-domain copies ↗" : "Check official availability ↗";

 modal.hidden = false;
 document.body.style.overflow = "hidden";
}

grid.addEventListener("click", e => {
 const c = e.target.closest(".movie-card");
 if (c) openMovie(c.dataset.id);
});

grid.addEventListener("keydown", e => {
 if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("movie-card")) {
  e.preventDefault();
  openMovie(e.target.dataset.id);
 }
});

function closeModal() {
 modal.hidden = true;
 document.body.style.overflow = "";
}

document.getElementById("close").addEventListener("click", closeModal);

modal.addEventListener("click", e => {
 if (e.target === modal) closeModal();
});

document.addEventListener("keydown", e => {
 if (e.key === "Escape") closeModal();
 if (e.key === "/" && document.activeElement !== search) {
  e.preventDefault();
  search.focus();
 }
});

// Start the catalogue
render();
