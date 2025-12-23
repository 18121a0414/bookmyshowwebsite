// ================== MOVIE DATA ==================
const MOVIES = {
  girlfriend: {
    title: "The Girlfriend",
    poster: "bookmyshowimages/The-Girlfriend.jpeg",
    meta1: "Telugu • 2D",
    meta2: "Romance, Drama",
    desc: "A young couple navigates love, emotions, and unexpected twists.",
    tags: ["Romance", "Drama"]
  },

  kaantha: {
    title: "Kaantha",
    poster: "bookmyshowimages/Kaantha.jpg",
    meta1: "Telugu • 2D",
    meta2: "Thriller",
    desc: "A gripping thriller filled with mystery and suspense.",
    tags: ["Thriller", "Mystery"]
  },

  dede2: {
    title: "De De Pyaar De 2",
    poster: "bookmyshowimages/de-de-pyaar-de-2.jpg",
    meta1: "Hindi • 2D",
    meta2: "Comedy, Romance",
    desc: "A fun-filled romantic comedy with unexpected twists.",
    tags: ["Comedy", "Romance", "Family"]
  },

  jatadhara: {
    title: "Jatadhara",
    poster: "bookmyshowimages/Jatadhara.webp",
    meta1: "Telugu • 2D",
    meta2: "Action",
    desc: "A high-energy action-packed story of power and courage.",
    tags: ["Action", "Drama"]
  },

  bahubali: {
    title: "Bahubali: The Epic",
    poster: "bookmyshowimages/Bahubali-the epic.webp",
    meta1: "Telugu • 2D",
    meta2: "Epic, Action",
    desc: "An epic saga set in Mahishmati with breathtaking action sequences.",
    tags: ["Epic", "Action", "Drama"]
  },

  shiva: {
    title: "Shiva",
    poster: "bookmyshowimages/Shiva.jpeg",   // use your actual filename here
    meta1: "Telugu • 2D",
    meta2: "Action, Drama",
    desc: "A rebellious student takes on the system and local goons.",
    tags: ["Action", "Drama"]
  }
};

// =============== COMMON HELPERS =================
function getQueryParams() {
  return new URLSearchParams(window.location.search);
}

// =============== BOOKING PAGE ===================
function initBookingPage() {
  const params = getQueryParams();
  const movieId = params.get("movie") || "girlfriend";
  const movie = MOVIES[movieId];

  if (!movie) return;

  // Fill movie details
  const titleEl = document.getElementById("movie-title");
  const posterEl = document.getElementById("movie-poster");
  const meta1El = document.getElementById("movie-meta1");
  const meta2El = document.getElementById("movie-meta2");
  const descEl  = document.getElementById("movie-desc");
  const tagsWrap = document.getElementById("movie-tags");

  if (titleEl) titleEl.textContent = movie.title;
  if (posterEl) {
    posterEl.src = movie.poster;
    posterEl.alt = movie.title;
  }
  if (meta1El) meta1El.textContent = movie.meta1;
  if (meta2El) meta2El.textContent = movie.meta2;
  if (descEl)  descEl.textContent  = movie.desc;

  if (tagsWrap) {
    tagsWrap.innerHTML = "";
    movie.tags.forEach(tag => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tag;
      tagsWrap.appendChild(span);
    });
  }

  // helper to read selected radio
  function getSelected(name) {
    const el = document.querySelector(`input[name="${name}"]:checked`);
    return el ? el.value : "";
  }

  const proceedBtn = document.getElementById("proceed-seats-btn");
  if (!proceedBtn) return;

  proceedBtn.addEventListener("click", () => {
    const cinema = getSelected("cinema");
    const date   = getSelected("date");
    const time   = getSelected("time");

    if (!cinema || !date || !time) {
      alert("Please select cinema, date and time.");
      return;
    }

    const url =
      `seats.html?movie=${encodeURIComponent(movieId)}` +
      `&cinema=${encodeURIComponent(cinema)}` +
      `&date=${encodeURIComponent(date)}` +
      `&time=${encodeURIComponent(time)}`;

    window.location.href = url;
  });
}

// =============== SEATS PAGE =====================
function initSeatsPage() {
  const params = getQueryParams();
  const movieId = params.get("movie") || "girlfriend";
  const cinema  = params.get("cinema") || "Cinema";
  const date    = params.get("date")   || "Date";
  const time    = params.get("time")   || "Time";

  const movie = MOVIES[movieId];

  const titleEl   = document.getElementById("seats-movie-title");
  const infoEl    = document.getElementById("seats-show-info");
  const totalEl   = document.getElementById("seats-total-price");
  const countEl   = document.getElementById("seats-count-text");
  const smallText = document.getElementById("seats-small-text");

  if (titleEl)  titleEl.textContent = movie ? movie.title : "Movie";
  if (infoEl)   infoEl.textContent  = `${cinema} • ${date} • ${time}`;

  const pricePerTicket = 200;

  function updateSeatSummary() {
    const selectedSeats = Array.from(
      document.querySelectorAll(".seat-checkbox:checked")
    ).map(s => s.value);

    const count = selectedSeats.length;
    const total = count * pricePerTicket;

    if (totalEl) totalEl.textContent = `₹${total}`;
    if (countEl) {
      countEl.textContent = `${count} ticket${count === 1 ? "" : "s"} selected`;
    }

    if (smallText) {
      smallText.textContent =
        count === 0 ? "No seats selected." : `Seats: ${selectedSeats.join(", ")}`;
    }
  }

  document.querySelectorAll(".seat-checkbox").forEach(cb => {
    cb.addEventListener("change", updateSeatSummary);
  });

  updateSeatSummary();

  const confirmBtn = document.getElementById("confirm-seats-btn");
  if (!confirmBtn) return;

  confirmBtn.addEventListener("click", () => {
    const selectedSeats = Array.from(
      document.querySelectorAll(".seat-checkbox:checked")
    ).map(s => s.value);

    if (selectedSeats.length === 0) {
      alert("Please select at least one seat.");
      return;
    }

    const amount = selectedSeats.length * pricePerTicket;

    const url =
      `payment.html?movie=${encodeURIComponent(movieId)}` +
      `&cinema=${encodeURIComponent(cinema)}` +
      `&date=${encodeURIComponent(date)}` +
      `&time=${encodeURIComponent(time)}` +
      `&seats=${encodeURIComponent(selectedSeats.join(","))}` +
      `&amount=${encodeURIComponent(amount)}`;

    window.location.href = url;
  });
}

// =============== PAYMENT PAGE ===================
function initPaymentPage() {
  const params = getQueryParams();
  const movieId    = params.get("movie")  || "girlfriend";
  const cinema     = params.get("cinema") || "Cinema";
  const date       = params.get("date")   || "Date";
  const time       = params.get("time")   || "Time";
  const seatsParam = params.get("seats")  || "";
  const baseAmount = Number(params.get("amount") || 0);

  const movie = MOVIES[movieId];
  const movieTitle = movie ? movie.title : "Movie";

  const seatsArray = seatsParam ? seatsParam.split(",") : [];
  const seatsText  = seatsArray.length ? seatsArray.join(", ") : "No seats";

  // Use your existing IDs from payment.html
  const movieTitleEl = document.getElementById("p-movie");
  const showInfoEl   = document.getElementById("p-cinema");
  const seatsEl      = document.getElementById("p-seats");
  const baseAmtEl    = document.getElementById("p-base");
  const feeEl        = document.getElementById("p-fee");
  const totalEl      = document.getElementById("p-total");

  if (movieTitleEl) movieTitleEl.textContent = movieTitle;
  if (showInfoEl)   showInfoEl.textContent   = `${cinema} • ${date} • ${time}`;
  if (seatsEl)      seatsEl.textContent      = `Seats: ${seatsText}`;
  if (baseAmtEl)    baseAmtEl.textContent    = `Tickets amount ₹${baseAmount}`;

  const fee = 30; // flat demo fee
  if (feeEl)   feeEl.textContent   = `Convenience fee ₹${fee}`;
  if (totalEl) totalEl.innerHTML   = `<strong>Payable Amount ₹${baseAmount + fee}</strong>`;

  // Simple tab switching (Card / UPI)
  const tabCard = document.getElementById("tabCard");
  const tabUpi  = document.getElementById("tabUpi");
  const cardForm = document.getElementById("cardForm");
  const upiForm  = document.getElementById("upiForm");

  if (tabCard && tabUpi && cardForm && upiForm) {
    tabCard.addEventListener("click", () => {
      tabCard.classList.add("active");
      tabUpi.classList.remove("active");
      cardForm.style.display = "block";
      upiForm.style.display  = "none";
    });

    tabUpi.addEventListener("click", () => {
      tabUpi.classList.add("active");
      tabCard.classList.remove("active");
      cardForm.style.display = "none";
      upiForm.style.display  = "block";
    });
  }

  const payBtnCard = document.getElementById("pay-now-btn");
  const payBtnUpi  = document.getElementById("pay-now-btn-upi");

  function onPay() {
    // ⬇️ build success page URL and go there
    const successURL =
      `success.html?movieTitle=${encodeURIComponent(movieTitle)}` +
      `&cinema=${encodeURIComponent(cinema)}` +
      `&date=${encodeURIComponent(date)}` +
      `&time=${encodeURIComponent(time)}` +
      `&seats=${encodeURIComponent(seatsText)}` +
      `&amount=${encodeURIComponent(baseAmount + fee)}`;

    window.location.href = successURL;
  }

  if (payBtnCard) payBtnCard.addEventListener("click", onPay);
  if (payBtnUpi)  payBtnUpi.addEventListener("click", onPay);
}


// =============== INIT BASED ON PAGE + CAROUSEL =============
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.getAttribute("data-page");

  if (page === "booking") {
    initBookingPage();
  } else if (page === "seats") {
    initSeatsPage();
  } else if (page === "payment") {
    initPaymentPage();
  }


  const cityBtn = document.getElementById("cityBtn");
const cityMenu = document.getElementById("cityMenu");
const currentCity = document.getElementById("current-city");

if (cityBtn && cityMenu) {

  cityBtn.addEventListener("click", () => {
    cityMenu.style.display = cityMenu.style.display === "block" ? "none" : "block";
  });

  cityMenu.querySelectorAll("p").forEach(item => {
    item.addEventListener("click", () => {
      currentCity.textContent = item.dataset.city;
      cityMenu.style.display = "none";
    });
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (!cityBtn.contains(e.target) && !cityMenu.contains(e.target)) {
      cityMenu.style.display = "none";
    }
  });
}

  
  // ===== MOVIE CAROUSEL ARROWS (home page) =====
// ================== SIMPLE APP.JS ==================
// This file ONLY handles the movie slider right now.
// You can add booking / seats / payment later below this.

// Wait until HTML is loaded
document.addEventListener("DOMContentLoaded", function () {
  const row   = document.getElementById("movieRow");
  const left  = document.getElementById("movies-left");
  const right = document.getElementById("movies-right");

  console.log("Carousel init:", { row, left, right });

  // If something is missing, stop
  if (!row || !left || !right) return;

  // Determine how much to scroll = width of one card + gap
  const firstCard = row.querySelector(".movie-card");
  let scrollStep = 320; // fallback
  if (firstCard) {
    const cardWidth = firstCard.getBoundingClientRect().width;
    scrollStep = cardWidth + 22; // 22px = gap in CSS
  }

  // Move right
  right.addEventListener("click", function (e) {
    e.preventDefault();
    row.scrollBy({
      left: scrollStep,
      behavior: "smooth"
    });
  });

  // Move left
  left.addEventListener("click", function (e) {
    e.preventDefault();
    row.scrollBy({
      left: -scrollStep,
      behavior: "smooth"
    });
  });
});
function getQuery(name) {
  return new URLSearchParams(window.location.search).get(name);
}

if (document.body.dataset.page === "booking") {

  document.getElementById("movie-title").textContent = getQuery("title");
  document.getElementById("movie-meta1").textContent = getQuery("lang");
  document.getElementById("movie-meta2").textContent = getQuery("genre");
  document.getElementById("movie-desc").textContent = getQuery("desc");

  let poster = getQuery("poster");
  if (poster) {
    document.getElementById("movie-poster").src = poster;
  }
}

});
document.addEventListener("DOMContentLoaded", () => {
  const locationBtn = document.querySelector(".location-btn");
  const cityMenu = document.querySelector(".city-menu");
  const currentCity = document.getElementById("current-city");

  if (locationBtn && cityMenu && currentCity) {
    locationBtn.addEventListener("click", () => {
      cityMenu.style.display = cityMenu.style.display === "block" ? "none" : "block";
    });

    cityMenu.querySelectorAll("p").forEach(city => {
      city.addEventListener("click", () => {
        currentCity.textContent = city.textContent;
        cityMenu.style.display = "none";
      });
    });

    document.addEventListener("click", (e) => {
      if (!locationBtn.contains(e.target) && !cityMenu.contains(e.target)) {
        cityMenu.style.display = "none";
      }
    });
  }
});
