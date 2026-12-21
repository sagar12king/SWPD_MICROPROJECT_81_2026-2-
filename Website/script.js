/* =====================================================
   CineBook - script.js  (shared by all pages)
   Each page has <body data-page="...">, and at the bottom
   of this file we run the init function for that page.

   localStorage keys used:
     selectedMovie -> id of the movie the user clicked
     booking       -> { movieId, theatre, date, time, seats, total ... }
     customer      -> { name, email, phone }
     bookedShows   -> seats already booked (per show)
     lastTicket    -> the confirmed ticket shown on ticket.html
   ===================================================== */

/* ---------- 1. DATA (edit here to add movies / theatres) ---------- */
const MOVIES = [
  // status "now" = Now Showing, "soon" = Coming Soon. c1/c2 = poster colours, poster = image path
  {
    id: 1, title: "Inception", lang: "English", genre: "Sci-Fi", duration: "2h 28m", rating: 8.8, cert: "UA", status: "now", icon: "🌀", poster: "images/inception.jpg", c1: "#2c5a8a", c2: "#0b1622",
    trailer: "https://youtu.be/Fnaw9iCYUd8?si=AXhRyHkF1bjgE-TC",
    director: "Christopher Nolan", cast: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page, Tom Hardy",
    synopsis: "A skilled thief who steals secrets from inside people's dreams is offered one last job: plant an idea in a target's mind instead of stealing one."
  },
  {
    id: 3, title: "The Dark Knight", lang: "English", genre: "Action", duration: "2h 32m", rating: 9.0, cert: "UA", status: "now", icon: "🦇", poster: "images/dark-knight.jpg", c1: "#394b66", c2: "#07090d",
    trailer: "https://youtu.be/EXeTwQWrcwY?si=vapBevN4QjjjGfUX",
    director: "Christopher Nolan", cast: "Christian Bale, Heath Ledger, Aaron Eckhart, Gary Oldman",
    synopsis: "Batman faces the Joker, a criminal mastermind who pushes Gotham City towards chaos and tests the limits of the hero."
  },
  {
    id: 4, title: "Oppenheimer", lang: "English", genre: "Thriller", duration: "3h 00m", rating: 8.3, cert: "A", status: "now", icon: "💥", poster: "images/oppenheimer.jpg", c1: "#a8541b", c2: "#160b05",
    trailer: "https://youtu.be/SdHe-JseJfQ?si=L07OIW-GrK8Ygvuk",
    director: "Christopher Nolan", cast: "Cillian Murphy, Emily Blunt, Robert Downey Jr., Matt Damon",
    synopsis: "The story of J. Robert Oppenheimer and the scientists who built the atomic bomb during World War II, and the price of that creation."
  },
  {
    id: 5, title: "Dune: Part Two", lang: "English", genre: "Adventure", duration: "2h 46m", rating: 8.6, cert: "UA", status: "now", icon: "🏜️", poster: "images/dune2.jpg", c1: "#b8742a", c2: "#1a0f06",
    trailer: "https://youtu.be/Way9Dexny3w?si=UdC-45ekl9d0b7P5",
    director: "Denis Villeneuve", cast: "Timothée Chalamet, Zendaya, Rebecca Ferguson, Austin Butler",
    synopsis: "Paul Atreides joins the Fremen on the desert planet Arrakis and fights to avenge his family while choosing between love and the fate of the universe."
  },
  {
    id: 6, title: "John Wick: Chapter 4", lang: "English", genre: "Action", duration: "2h 49m", rating: 7.7, cert: "A", status: "now", icon: "🔫", poster: "images/john-wick4.jpg", c1: "#7d1f3a", c2: "#0a0a10",
    trailer: "https://youtu.be/qEVUtrk8_B4?si=KhDr8TFixQ3Q_p8r",
    director: "Chad Stahelski", cast: "Keanu Reeves, Donnie Yen, Bill Skarsgård, Laurence Fishburne",
    synopsis: "John Wick takes on the High Table and its powerful allies in a fight that stretches from Osaka to Berlin to Paris."
  },
  {
    id: 7, title: "3 Idiots", lang: "Hindi", genre: "Comedy", duration: "2h 50m", rating: 8.4, cert: "U", status: "now", icon: "🎓", poster: "images/3-idiots.jpg", c1: "#1f7a6d", c2: "#08201d",
    trailer: "https://youtu.be/K0eDlFX9GMc?si=oamRSPdZEfryS1Jq",
    director: "Rajkumar Hirani", cast: "Aamir Khan, R. Madhavan, Sharman Joshi, Kareena Kapoor",
    synopsis: "Two friends search for their long-lost college buddy Rancho, who taught them to follow their passion and not just chase marks."
  },
  {
    id: 8, title: "Jawan", lang: "Hindi", genre: "Action", duration: "2h 49m", rating: 7.0, cert: "UA", status: "now", icon: "🎬", poster: "images/jawan.jpg", c1: "#8a2d2d", c2: "#140808",
    trailer: "https://youtu.be/MWOlnZSnXJo?si=BWidCe-Bzk7NUKAA",
    director: "Atlee", cast: "Shah Rukh Khan, Nayanthara, Vijay Sethupathi, Deepika Padukone",
    synopsis: "A man driven by a personal vendetta sets out to correct the wrongs in society, with a group of women by his side."
  },
  {
    id: 9, title: "Dangal", lang: "Hindi", genre: "Drama", duration: "2h 41m", rating: 8.3, cert: "U", status: "now", icon: "🤼", poster: "images/dangal.jpg", c1: "#9a6b1a", c2: "#1a1204",
    trailer: "https://youtu.be/XuIVa_K59QE?si=y-PTyYb2jGuQ8mPj",
    director: "Nitesh Tiwari", cast: "Aamir Khan, Fatima Sana Shaikh, Sanya Malhotra, Sakshi Tanwar",
    synopsis: "Former wrestler Mahavir Singh Phogat trains his daughters to become world-class wrestlers, challenging the norms of their village."
  },
  {
    id: 10, title: "Avengers: Doomsday", lang: "English", genre: "Action", duration: "TBA", rating: "-", cert: "UA", status: "soon", icon: "🛡️", poster: "images/avengers-doomsday.jpg", c1: "#3a3f8f", c2: "#0a0b1a",
    trailer: "https://youtu.be/Wb8Tq_HD4E8?si=MiitWKNpwhcn82mc",
    director: "Russo Brothers", cast: "Marvel ensemble cast (to be announced)",
    synopsis: "Earth's mightiest heroes face their biggest threat yet in the next chapter of the Marvel Cinematic Universe."
  },
  {
    id: 12, title: "Ramayana", lang: "Hindi", genre: "Drama", duration: "TBA", rating: "-", cert: "U", status: "now", icon: "🏹", poster: "images/ramayana.jpg", c1: "#b0541e", c2: "#1c0c05",
    trailer: "https://youtu.be/1zip1rNaNYs?si=u_Xui9fS1SjDkaQs",
    director: "Nitesh Tiwari", cast: "Ranbir Kapoor, Sai Pallavi, Yash",
    synopsis: "A grand retelling of the ancient Indian epic about Lord Rama's journey, his exile and the battle against Ravana."
  }
];

// Fictional theatres, each with its own showtimes
const THEATRES = [
  { id: 1, name: "CineMax Galaxy Mall", info: "Dolby Atmos, M-Ticket, food court", times: ["10:15 AM", "01:30 PM", "04:45 PM", "08:00 PM", "11:15 PM"] },
  { id: 2, name: "Starlight Multiplex", info: "4K laser projection, recliner seats", times: ["09:45 AM", "12:50 PM", "04:00 PM", "07:15 PM", "10:30 PM"] },
  { id: 3, name: "Royal Cinepolis", info: "Giant screen, cancellation available", times: ["11:00 AM", "02:20 PM", "05:40 PM", "09:00 PM"] },
  { id: 4, name: "Metro Picture House", info: "Classic screen, budget friendly", times: ["10:00 AM", "01:00 PM", "06:00 PM", "09:30 PM"] }
];

// Seat layout: rows from front (A) to back (J). "seats" = seats per row.
const SEAT_ROWS = [
  { row: "A", type: "Silver", price: 200, seats: 12 }, { row: "B", type: "Silver", price: 200, seats: 12 },
  { row: "C", type: "Silver", price: 200, seats: 12 }, { row: "D", type: "Silver", price: 200, seats: 12 },
  { row: "E", type: "Gold", price: 300, seats: 12 }, { row: "F", type: "Gold", price: 300, seats: 12 },
  { row: "G", type: "Gold", price: 300, seats: 12 }, { row: "H", type: "Gold", price: 300, seats: 12 },
  { row: "I", type: "Recliner", price: 500, seats: 8 }, { row: "J", type: "Recliner", price: 500, seats: 8 }
];
const FEE_PER_TICKET = 20;   // convenience fee in rupees
const MAX_SEATS = 8;

/* ---------- 2. SMALL HELPER FUNCTIONS ---------- */
const $ = (sel) => document.querySelector(sel);
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));   // store any object
const load = (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } };
const rupee = (n) => "₹" + n.toLocaleString("en-IN");
const getMovie = (id) => MOVIES.find((m) => m.id === Number(id));
const pad = (n) => String(n).padStart(2, "0");

// Turns any text into a number. Same text always gives the same number,
// so "sold seats" and the QR pattern stay the same for the same show.
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
// Seeded random number generator (gives repeatable "random" numbers)
function rng(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Next n days starting today
function nextDays(n) {
  const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const list = [];
  for (let i = 0; i < n; i++) {
    const d = new Date(); d.setDate(d.getDate() + i);
    list.push({
      iso: d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()),
      day: names[d.getDay()], num: d.getDate(), mon: months[d.getMonth()],
      label: names[d.getDay()] + ", " + d.getDate() + " " + months[d.getMonth()]
    });
  }
  return list;
}
// Has this showtime already started? ("07:45 PM" on a given date)
function isPast(iso, time) {
  const [t, ap] = time.split(" ");
  let [h, m] = t.split(":").map(Number);
  if (ap === "PM" && h < 12) h += 12;
  if (ap === "AM" && h === 12) h = 0;
  return new Date(iso + "T" + pad(h) + ":" + pad(m) + ":00") < new Date();
}
const showKey = (b) => [b.movieId, b.theatreId, b.date, b.time].join("|");

// Seats already sold for a show = some "pretend" sold seats + seats really booked in this browser
function getBooked(key) {
  const sold = [];
  SEAT_ROWS.forEach((r) => {
    for (let n = 1; n <= r.seats; n++) {
      if (hash(key + r.row + n) % 100 < 22) sold.push(r.row + n);   // about 22% sold
    }
  });
  const real = (load("bookedShows") || {})[key] || [];
  return sold.concat(real);
}

/* ---------- 3. REUSABLE UI PIECES ---------- */
// Avatar: returns an <img> for image data / paths / URLs, otherwise the emoji or text
function avatarHTML(av, cls) {
  const isImage = av.startsWith("data:image") || av.startsWith("http") ||
    ["images/", ".png", ".jpg", ".webp"].some((part) => av.includes(part));
  if (!isImage) return av;
  const src = av.replace(/"/g, "&quot;");     // SVG data URIs can contain double quotes
  return `<img src="${src}" alt="Avatar" class="${cls}">`;
}
// Poster with real image from images/ folder
function posterHTML(m) {
  return `<div class="poster" style="--c1:${m.c1};--c2:${m.c2}">
    <img src="${m.poster}" alt="${m.title}" class="movie-poster-img">
    <span class="rating">★ ${m.rating}</span><span class="cert">${m.cert}</span>
    <span class="ptitle">${m.title}</span></div>`;
}
function cardHTML(m) {
  return `<article class="card" tabindex="0" data-id="${m.id}">
    ${posterHTML(m)}
    <div class="card-body"><h3>${m.title}</h3><p>${m.genre}, ${m.lang}</p></div></article>`;
}

function openMovie(id) {            // remember the movie, then go to the details page
  const movieId = Number(id);
  if (!movieId || !getMovie(movieId)) return;
  try { save("selectedMovie", movieId); } catch (e) { /* storage blocked: the URL still carries the id */ }
  window.location.href = "movie-details.html?id=" + movieId;
}

// Converts any YouTube link (youtu.be or watch?v=) into an embeddable URL
function toEmbedUrl(url) {
  if (!url) return "";
  if (url.includes("/embed/")) return url;
  const match = url.match(/(?:youtu\.be\/|v=|\/shorts\/)([A-Za-z0-9_-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0` : url;
}

// Pop-up Trailer Window (plays real YouTube video if available)
function openTrailer(m) {
  const box = document.createElement("div");
  box.className = "modal";
  const embedSrc = toEmbedUrl(m.trailer);
  const content = embedSrc
    ? `<iframe width="100%" height="420" src="${embedSrc}" title="${m.title} Trailer" frameborder="0" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen style="border-radius:12px;"></iframe>
       <p class="muted small" style="margin-top:10px;text-align:right;"><a href="${m.trailer}" target="_blank" rel="noopener" style="color:#ff4757;text-decoration:none;font-weight:600;">Open on YouTube ↗</a></p>`
    : `<div class="screen" style="--c1:${m.c1};--c2:${m.c2}"><div class="play">▶</div><p>${m.title}: Official Trailer</p></div>
       <p class="muted small">Trailer link not added yet.</p>`;

  box.innerHTML = `<div class="modal-box" role="dialog" aria-label="Trailer" style="max-width:780px;width:92%;">
    <button class="modal-x" aria-label="Close">✕</button>
    ${content}
  </div>`;
  document.body.appendChild(box);
  function close() { box.remove(); document.removeEventListener("keydown", onKey); }
  function onKey(e) { if (e.key === "Escape") close(); }
  box.querySelector(".modal-x").onclick = close;
  box.onclick = (e) => { if (e.target === box) close(); };
  document.addEventListener("keydown", onKey);
}

// Draws a QR-looking square on a <canvas>. It is decorative (not a real QR standard),
// but the same text always gives the same pattern.
function drawQR(canvas, text) {
  const N = 29, cell = 8;
  canvas.width = canvas.height = N * cell;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
  const rand = rng(hash(text));
  const inFinder = (r, c) => (r < 8 && c < 8) || (r < 8 && c >= N - 8) || (r >= N - 8 && c < 8);
  ctx.fillStyle = "#000";
  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++)
      if (!inFinder(r, c) && rand() > 0.52) ctx.fillRect(c * cell, r * cell, cell, cell);
  // three square "finder" corners
  [[0, 0], [0, N - 7], [N - 7, 0]].forEach(([r, c]) => {
    ctx.fillStyle = "#000"; ctx.fillRect(c * cell, r * cell, 7 * cell, 7 * cell);
    ctx.fillStyle = "#fff"; ctx.fillRect((c + 1) * cell, (r + 1) * cell, 5 * cell, 5 * cell);
    ctx.fillStyle = "#000"; ctx.fillRect((c + 2) * cell, (r + 2) * cell, 3 * cell, 3 * cell);
  });
}
// Draws a barcode of random-width black bars
function drawBarcode(canvas, text) {
  canvas.width = 300; canvas.height = 70;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#f4f4f7"; ctx.fillRect(0, 0, 300, 70);
  const rand = rng(hash(text)); ctx.fillStyle = "#000";
  let x = 8;
  while (x < 290) {
    const w = 1 + Math.floor(rand() * 3);
    if (rand() > 0.4) ctx.fillRect(x, 4, w, 62);
    x += w + 1 + Math.floor(rand() * 2);
  }
}

/* ---------- 4. HOME PAGE (index.html) ---------- */
function initHome() {
  const state = { lang: "All", genre: "All", q: "" };

  // Hero banner uses Ramayana (id: 12)
  const hero = getMovie(12);
  const heroBox = $("#hero");
  heroBox.style.setProperty("--c1", hero.c1);
  heroBox.style.setProperty("--c2", hero.c2);
  heroBox.style.backgroundImage = `linear-gradient(90deg, rgba(12,12,18,0.92) 40%, rgba(12,12,18,0.35) 100%), url('${hero.poster}')`;
  heroBox.style.backgroundSize = "cover";
  heroBox.style.backgroundPosition = "center";
  heroBox.dataset.icon = "";
  $("#heroTitle").textContent = hero.title;
  $("#heroText").textContent = hero.genre + ", " + hero.lang + ", " + hero.duration + ". " + hero.synopsis;
  $("#heroBook").onclick = () => openMovie(hero.id);
  $("#heroTrailer").onclick = () => openTrailer(hero);

  // Fill the genre drop-down from the movie list
  const genres = [...new Set(MOVIES.map((m) => m.genre))].sort();
  genres.forEach((g) => $("#genre").insertAdjacentHTML("beforeend", `<option value="${g}">${g}</option>`));

  // Draw both grids using the current filters
  function render() {
    const list = MOVIES.filter((m) =>
      (state.lang === "All" || m.lang === state.lang) &&
      (state.genre === "All" || m.genre === state.genre) &&
      m.title.toLowerCase().includes(state.q));
    const fill = (sel, status) => {
      const items = list.filter((m) => m.status === status);
      $(sel).innerHTML = items.length ? items.map(cardHTML).join("") : `<p class="empty">No movies match your filters.</p>`;
    };
    fill("#nowGrid", "now");
    const soonItems = list.filter((m) => m.status === "soon" && m.id !== 12);
    $("#soonGrid").innerHTML = soonItems.length ? soonItems.map(cardHTML).join("") : `<p class="empty">No movies match your filters.</p>`;
  }
  render();

  // Events
  $("#search").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); render(); });
  $("#genre").addEventListener("change", (e) => { state.genre = e.target.value; render(); });
  $("#langChips").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip"); if (!chip) return;
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("on"));
    chip.classList.add("on"); state.lang = chip.dataset.lang; render();
  });
  // One click handler for all cards (event delegation)
  const openFromCard = (e) => { const card = e.target.closest(".card"); if (card) openMovie(card.dataset.id); };
  document.querySelector("main").addEventListener("click", openFromCard);
  document.querySelector("main").addEventListener("keydown", (e) => { if (e.key === "Enter") openFromCard(e); });
}

/* ---------- 5. MOVIE DETAILS PAGE ---------- */
function initDetails() {
  // Read the id from the URL first (works on file://), then fall back to localStorage
  const urlId = new URLSearchParams(window.location.search).get("id");
  const m = getMovie(urlId || load("selectedMovie"));
  if (!m) { window.location.href = "index.html"; return; }
  try { save("selectedMovie", m.id); } catch (e) { /* ignore */ }
  document.title = m.title + " - CineBook";

  const bookBtnHTML = m.status === "now"
    ? `<button class="btn" id="scrollBookBtn">Book Tickets</button>`
    : "";

  $("#banner").style.setProperty("--c1", m.c1); $("#banner").style.setProperty("--c2", m.c2);
  $("#banner").innerHTML = `<div class="wrap banner-in">${posterHTML(m)}<div>
      <h1>${m.title}</h1>
      <div class="meta"><span class="star">★ ${m.rating}/10</span><span>${m.genre}</span><span>${m.lang}</span><span>${m.duration}</span><span>${m.cert}</span></div>
      <p>${m.synopsis}</p>
      <p><b>Director:</b> ${m.director}</p>
      <p><b>Cast:</b> ${m.cast}</p>
      <div style="display:flex;gap:12px;margin-top:16px;flex-wrap:wrap;">
        ${bookBtnHTML}
        <button class="btn btn-ghost" id="trailerBtn">▶ Watch trailer</button>
      </div></div></div>`;

  $("#trailerBtn").onclick = () => openTrailer(m);
  const scrollBtn = $("#scrollBookBtn");
  if (scrollBtn) {
    scrollBtn.onclick = () => $("#dates").scrollIntoView({ behavior: "smooth" });
  }

  const days = nextDays(7);
  let dayIndex = 0;

  function renderDates() {
    $("#dates").innerHTML = days.map((d, i) =>
      `<button class="date ${i === dayIndex ? "on" : ""}" data-i="${i}">${d.day}<b>${d.num}</b>${d.mon}</button>`).join("");
  }
  function renderShows() {
    if (m.status === "soon") {
      $("#shows").innerHTML = `<div class="notice">Booking for <b>${m.title}</b> has not opened yet. Check back closer to the release date.</div>`;
      return;
    }
    const day = days[dayIndex];
    $("#shows").innerHTML = THEATRES.map((t) => {
      const slots = t.times.map((time) => {
        const past = isPast(day.iso, time);
        const level = hash(m.id + t.name + day.iso + time) % 3;          // 0 green, 1 amber, 2 red
        const cls = ["", "mid", "low"][level], note = ["Available", "Filling fast", "Almost full"][level];
        return `<button class="slot ${cls}" data-t="${t.id}" data-time="${time}" ${past ? "disabled" : ""}>${time}<small>${past ? "Closed" : note}</small></button>`;
      }).join("");
      return `<div class="theatre"><h3>${t.name}</h3><p class="muted small">${t.info}</p><div class="slots">${slots}</div></div>`;
    }).join("");
  }
  renderDates(); renderShows();

  $("#dates").addEventListener("click", (e) => {
    const b = e.target.closest(".date"); if (!b) return;
    dayIndex = Number(b.dataset.i); renderDates(); renderShows();
  });
  // Clicking a showtime saves the booking so far, then opens the seat page
  $("#shows").addEventListener("click", (e) => {
    const b = e.target.closest(".slot"); if (!b || b.disabled) return;
    const t = THEATRES.find((x) => x.id === Number(b.dataset.t));
    save("booking", {
      movieId: m.id, theatreId: t.id, theatre: t.name,
      date: days[dayIndex].iso, dateLabel: days[dayIndex].label, time: b.dataset.time, seats: []
    });
    window.location.href = "seats.html";
  });
}

/* ---------- 6. SEAT SELECTION PAGE ---------- */
function initSeats() {
  const b = load("booking");
  if (!b) { window.location.href = "index.html"; return; }
  const m = getMovie(b.movieId);
  const booked = getBooked(showKey(b));
  let selected = [];                       // seats clicked by the user, e.g. ["E5","E6"]

  $("#seatTitle").textContent = m.title;
  $("#seatSub").textContent = b.theatre + ", " + b.dateLabel + ", " + b.time;
  $("#sMovie").textContent = m.title; $("#sTheatre").textContent = b.theatre;
  $("#sWhen").textContent = b.dateLabel + ", " + b.time;

  // Build the seat map row by row
  let html = "", lastType = "";
  SEAT_ROWS.forEach((r) => {
    if (r.type !== lastType) { html += `<p class="cat">${r.type} (${rupee(r.price)})</p>`; lastType = r.type; }
    html += `<div class="srow"><span class="rlabel">${r.row}</span>`;
    for (let n = 1; n <= r.seats; n++) {
      const id = r.row + n, isBooked = booked.includes(id);
      if (n === r.seats / 2 + 1) html += `<span class="aisle"></span>`;     // walking gap in the middle
      html += `<button class="seat ${r.type === "Recliner" ? "recliner" : ""} ${isBooked ? "booked" : ""}" data-id="${id}" ${isBooked ? "disabled" : ""} aria-label="Seat ${id}">${n}</button>`;
    }
    html += `<span class="rlabel">${r.row}</span></div>`;
  });
  $("#seatmap").innerHTML = html;

  const priceOf = (id) => SEAT_ROWS.find((r) => r.row === id[0]).price;
  function update() {
    const total = selected.reduce((sum, id) => sum + priceOf(id), 0);
    $("#sSeats").textContent = selected.length ? selected.join(", ") : "None selected";
    $("#sCount").textContent = selected.length;
    $("#sTotal").textContent = rupee(total);
    $("#proceed").disabled = selected.length === 0;
  }
  // Click a seat to select or un-select it
  $("#seatmap").addEventListener("click", (e) => {
    const s = e.target.closest(".seat"); if (!s || s.disabled) return;
    const id = s.dataset.id;
    if (selected.includes(id)) {
      selected = selected.filter((x) => x !== id); s.classList.remove("selected");
    } else {
      if (selected.length >= MAX_SEATS) { alert("You can book a maximum of " + MAX_SEATS + " seats at a time."); return; }
      selected.push(id); s.classList.add("selected");
    }
    update();
  });
  $("#proceed").onclick = () => {
    b.seats = selected;
    b.subtotal = selected.reduce((sum, id) => sum + priceOf(id), 0);
    save("booking", b);
    window.location.href = "checkout.html";
  };
  update();
}

/* ---------- 7. CHECKOUT PAGE ---------- */
function initCheckout() {
  const b = load("booking");
  if (!b || !b.seats || !b.seats.length) { window.location.href = "index.html"; return; }
  const m = getMovie(b.movieId);
  b.fee = b.seats.length * FEE_PER_TICKET;
  b.total = b.subtotal + b.fee;
  save("booking", b);

  // Order summary
  $("#oMovie").textContent = m.title; $("#oTheatre").textContent = b.theatre;
  $("#oWhen").textContent = b.dateLabel + ", " + b.time; $("#oSeats").textContent = b.seats.join(", ");
  $("#oCount").textContent = b.seats.length; $("#oSub").textContent = rupee(b.subtotal);
  $("#oFee").textContent = rupee(b.fee); $("#oTotal").textContent = rupee(b.total);
  $("#qAmt").textContent = rupee(b.total);

  // Pre-fill details if the user entered them before
  const old = load("customer");
  if (old) { $("#name").value = old.name; $("#email").value = old.email; $("#phone").value = old.phone; }

  // QR code + 5 minute countdown
  let seconds = 300, nonce = 0, timerId;
  function newQR() {
    drawQR($("#qr"), "upi://pay?pa=cinebook@upi&am=" + b.total + "&tn=" + m.title + "&n=" + nonce);
    $("#qrframe").classList.remove("expired"); $("#renew").style.display = "none";
    $("#paid").disabled = false; seconds = 300;
    clearInterval(timerId);
    timerId = setInterval(() => {
      seconds--;
      $("#timer").textContent = pad(Math.floor(seconds / 60)) + ":" + pad(seconds % 60);
      if (seconds <= 0) {                       // QR expired
        clearInterval(timerId);
        $("#qrframe").classList.add("expired"); $("#renew").style.display = "inline-block"; $("#paid").disabled = true;
      }
    }, 1000);
    $("#timer").textContent = "05:00";
  }
  newQR();
  $("#renew").onclick = () => { nonce++; newQR(); };

  // Form validation
  function validate() {
    const name = $("#name").value.trim(), email = $("#email").value.trim(), phone = $("#phone").value.trim();
    const errs = {
      Name: name.length < 3 ? "Enter your full name" : "",
      Email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email address",
      Phone: /^[6-9]\d{9}$/.test(phone) ? "" : "Enter a 10-digit mobile number"
    };
    Object.keys(errs).forEach((k) => {
      $("#e" + k).textContent = errs[k]; $("#" + k.toLowerCase()).classList.toggle("bad", !!errs[k]);
    });
    return Object.values(errs).every((e) => e === "") ? { name, email, phone } : null;
  }

  // "I have paid" button: validate, show spinner, create the ticket
  $("#paid").onclick = () => {
    const customer = validate();
    if (!customer) return;
    save("customer", customer);

    const key = showKey(b);
    const taken = getBooked(key);
    if (b.seats.some((s) => taken.includes(s))) {        // safety check
      alert("Sorry, some of your seats were just booked. Please choose again.");
      window.location.href = "seats.html"; return;
    }
    clearInterval(timerId);
    $("#proc").classList.remove("hide");
    setTimeout(() => {
      const all = load("bookedShows") || {};
      all[key] = (all[key] || []).concat(b.seats);       // mark seats as sold
      save("bookedShows", all);
      save("lastTicket", Object.assign({}, b, {
        bookingId: "CB" + Math.floor(100000 + Math.random() * 900000),
        customer: customer, paidOn: new Date().toLocaleString("en-IN")
      }));
      window.location.href = "ticket.html";
    }, 2000);
  };
}

/* ---------- 8. E-TICKET PAGE ---------- */
function initTicket() {
  const t = load("lastTicket");
  const area = $("#ticketArea");
  if (!t) {
    area.innerHTML = `<div class="notice">You have no confirmed ticket yet.<br><br><a class="btn" href="index.html">Book a movie</a></div>`;
    return;
  }
  const m = getMovie(t.movieId);
  area.innerHTML = `
    <div class="ticket">
      <div class="ticket-main">
        <div class="ticket-head"><b>CineBook</b><span class="paid">PAID</span></div>
        <h2>${m.title}</h2>
        <p class="lang">${m.lang}, ${m.genre}, ${m.duration}, ${m.cert}</p>
        <div class="tgrid">
          <div><small>Booking ID</small><b>${t.bookingId}</b></div>
          <div><small>Theatre</small><b>${t.theatre}</b></div>
          <div><small>Date</small><b>${t.dateLabel}</b></div>
          <div><small>Showtime</small><b>${t.time}</b></div>
          <div><small>Seats (${t.seats.length})</small><b>${t.seats.join(", ")}</b></div>
          <div><small>Amount paid</small><b>${rupee(t.total)}</b></div>
          <div><small>Booked by</small><b>${t.customer.name}</b></div>
          <div><small>Paid on</small><b>${t.paidOn}</b></div>
        </div>
      </div>
      <div class="ticket-stub">
        <canvas id="tqr"></canvas>
        <canvas class="bar" id="tbar"></canvas>
        <p>Show this code at the cinema entry<br>${t.bookingId}</p>
      </div>
    </div>
    <div class="actions">
      <button class="btn" id="printBtn">Print / Download ticket</button>
      <a class="btn btn-ghost" href="index.html">Book another movie</a>
    </div>
    <p class="muted small no-print" style="text-align:center;margin-bottom:20px">Tip: in the print window choose "Save as PDF" to download the ticket.</p>`;
  const code = "CINEBOOK|" + t.bookingId + "|" + m.title + "|" + t.seats.join(",");
  drawQR($("#tqr"), code); drawBarcode($("#tbar"), code);
  $("#printBtn").onclick = () => window.print();
}

/* ---------- 9. RUN THE RIGHT CODE FOR THE CURRENT PAGE ---------- */
document.addEventListener("DOMContentLoaded", () => {
  // Show user profile avatar & dropdown in navbar instead of "Login" link
  const user = JSON.parse(localStorage.getItem("cinebookUser") || sessionStorage.getItem("cinebookUser") || "null");
  const loginLink = document.querySelector('#menu a[href="login.html"]');
  if (user && loginLink) {
    // Mask phone number: keep first 4 digits, hide last 6 with ******
    const rawDigits = (user.phone || "").replace("+91", "").replace(/\s+/g, "");
    const maskedPhone = rawDigits.length >= 4
      ? rawDigits.slice(0, 4) + "******"
      : "**********";

    const firstName = (user.name || "User").split(" ")[0];

    const wrap = document.createElement("div");
    wrap.className = "profile-wrap";
    wrap.innerHTML = `
      <button type="button" class="profile-btn" id="profileBtn">
        <span class="nav-av">${avatarHTML(user.avatar || "🎬", "nav-av-img")}</span>
        <span class="nav-name">${firstName}</span>
      </button>
      <div class="profile-menu" id="profileMenu">
        <div class="pm-top">
          <div class="pm-av">${avatarHTML(user.avatar || "🎬", "pm-av-img")}</div>
          <div>
            <strong>${user.name || "CineBook User"}</strong>
            <p>${user.email || ""}</p>
          </div>
        </div>
        <div class="pm-row">
          <span>Mobile</span>
          <b>${maskedPhone}</b>
        </div>
        <button type="button" class="pm-logout" id="logoutBtn">Logout</button>
      </div>
    `;
    loginLink.replaceWith(wrap);

    // Default avatar image sizes (:where lets any rule in your CSS file override these)
    document.head.insertAdjacentHTML("beforeend", `<style>
      :where(.nav-av-img, .pm-av-img) { display: inline-block; border-radius: 50%; object-fit: cover; vertical-align: middle; }
      :where(.nav-av-img) { width: 28px; height: 28px; }
      :where(.pm-av-img) { width: 48px; height: 48px; }
    </style>`);

    const pBtn = document.getElementById("profileBtn");
    const pMenu = document.getElementById("profileMenu");
    pBtn.onclick = (e) => {
      e.stopPropagation();
      pMenu.classList.toggle("open");
    };
    document.addEventListener("click", () => pMenu.classList.remove("open"));
    pMenu.onclick = (e) => e.stopPropagation();

    document.getElementById("logoutBtn").onclick = () => {
      localStorage.removeItem("cinebookUser");
      sessionStorage.removeItem("cinebookUser");
      window.location.href = "login.html";
    };
  }
  // Redirect to login page first if user has not logged in yet
  const page = document.body.dataset.page;
  if (page === "home" && !localStorage.getItem("cinebookUser") && !sessionStorage.getItem("cinebookUser")) {
    window.location.href = "login.html";
    return;
  }
  // mobile menu button (all pages)
  const burger = $("#burger");
  if (burger) burger.onclick = () => $("#menu").classList.toggle("open");

  const pages = { home: initHome, details: initDetails, seats: initSeats, checkout: initCheckout, ticket: initTicket };
  const init = pages[document.body.dataset.page];
  if (init) init();
});