/* =========================
   SIMPLE BOOK DATA
========================= */
const books = [
  { id: 1, title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", rating: 4.8 },
  { id: 2, title: "Pride and Prejudice", author: "Jane Austen", genre: "Classic", rating: 4.6 },
  { id: 3, title: "Murder on the Orient Express", author: "Agatha Christie", genre: "Mystery", rating: 4.5 },
  { id: 4, title: "The Alchemist", author: "Paulo Coelho", genre: "Fiction", rating: 4.2 },
  { id: 5, title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling", genre: "Fantasy", rating: 4.7 },
  { id: 6, title: "Atomic Habits", author: "James Clear", genre: "Self-Help", rating: 4.4 },
  { id: 7, title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic", rating: 4.1 },
  { id: 8, title: "The Silent Patient", author: "Alex Michaelides", genre: "Thriller", rating: 4.0 },
  { id: 9, title: "Dune", author: "Frank Herbert", genre: "Sci-Fi", rating: 4.6 }
];

/* =========================
   GET ELEMENTS
========================= */
const bookGrid = document.getElementById("bookGrid");
const emptyMsg = document.getElementById("emptyMsg");

const searchInput = document.getElementById("searchInput");
const genreSelect = document.getElementById("genreSelect");
const sortSelect = document.getElementById("sortSelect");
const clearBtn = document.getElementById("clearBtn");

const listItems = document.getElementById("listItems");
const listEmpty = document.getElementById("listEmpty");
const clearListBtn = document.getElementById("clearListBtn");

const hamburgerBtn = document.getElementById("hamburgerBtn");
const navLinks = document.getElementById("navLinks");

/* =========================
   GENRE DROPDOWN SETUP
========================= */
function fillGenres() {
  const genres = ["all", ...new Set(books.map(b => b.genre))];

  genreSelect.innerHTML = "";
  genres.forEach(g => {
    const opt = document.createElement("option");
    opt.value = g;
    opt.textContent = g === "all" ? "All" : g;
    genreSelect.appendChild(opt);
  });
}

/* =========================
   RENDER BOOKS
========================= */
function renderBooks(list) {
  bookGrid.innerHTML = "";

  if (list.length === 0) {
    emptyMsg.style.display = "block";
    return;
  } else {
    emptyMsg.style.display = "none";
  }

  list.forEach(book => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <span class="badge">${book.genre}</span>
      <h3>${book.title}</h3>
      <p class="meta">by ${book.author}</p>
      <div class="row">
        <span>⭐ ${book.rating}</span>
        <button class="small-btn" data-id="${book.id}">Add</button>
      </div>
    `;

    bookGrid.appendChild(card);
  });

  // Add button events
  const addButtons = document.querySelectorAll(".small-btn");
  addButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-id"));
      addToReadingList(id);
    });
  });
}

/* =========================
   FILTER + SORT
========================= */
function getFilteredBooks() {
  const text = searchInput.value.toLowerCase().trim();
  const genre = genreSelect.value;
  const sort = sortSelect.value;

  let result = books.slice();

  // Search
  if (text) {
    result = result.filter(b =>
      b.title.toLowerCase().includes(text) ||
      b.author.toLowerCase().includes(text)
    );
  }

  // Genre filter
  if (genre !== "all") {
    result = result.filter(b => b.genre === genre);
  }

  // Sort
  if (sort === "az") result.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "za") result.sort((a, b) => b.title.localeCompare(a.title));
  if (sort === "ratingHigh") result.sort((a, b) => b.rating - a.rating);
  if (sort === "ratingLow") result.sort((a, b) => a.rating - b.rating);

  return result;
}

function updateView() {
  renderBooks(getFilteredBooks());
}

/* =========================
   READING LIST (localStorage)
========================= */
const STORAGE_KEY = "readify_reading_list";

function loadList() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveList(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function addToReadingList(bookId) {
  const list = loadList();

  // prevent duplicates
  if (list.includes(bookId)) return;

  list.push(bookId);
  saveList(list);
  renderReadingList();
}

function removeFromReadingList(bookId) {
  let list = loadList();
  list = list.filter(id => id !== bookId);
  saveList(list);
  renderReadingList();
}

function clearReadingList() {
  saveList([]);
  renderReadingList();
}

function renderReadingList() {
  const list = loadList();
  listItems.innerHTML = "";

  if (list.length === 0) {
    listEmpty.style.display = "block";
    return;
  } else {
    listEmpty.style.display = "none";
  }

  list.forEach(id => {
    const book = books.find(b => b.id === id);
    if (!book) return;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${book.title}</span>
      <button class="remove-btn" data-id="${id}">Remove</button>
    `;
    listItems.appendChild(li);
  });

  // remove button events
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-id"));
      removeFromReadingList(id);
    });
  });
}

/* =========================
   NAV HAMBURGER (MOBILE)
========================= */
hamburgerBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

/* =========================
   EVENTS
========================= */
searchInput.addEventListener("input", updateView);
genreSelect.addEventListener("change", updateView);
sortSelect.addEventListener("change", updateView);

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  genreSelect.value = "all";
  sortSelect.value = "az";
  updateView();
});

clearListBtn.addEventListener("click", clearReadingList);

/* =========================
   STARTUP
========================= */
fillGenres();
updateView();
renderReadingList();

document.getElementById("year").textContent = new Date().getFullYear();