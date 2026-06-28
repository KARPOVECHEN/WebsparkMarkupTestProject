// ====== ДАННЫЕ ПОСТОВ ======
const POSTS = [
  {
    today: "Today",
    date: "9-08-2016",
    likes1: 128,
    comments1: 31,
    likes2: 67,
    comments2: 22,
    uploadDate: "11-04-2016",
    img: "img/photos/rows/row-1.jpeg",
    imgTile: "img/photos/tiles/tile-1.jpeg",
  },
  {
    today: "Today",
    date: "9-08-2016",
    likes1: 128,
    comments1: 31,
    likes2: 67,
    comments2: 22,
    uploadDate: "11-04-2016",
    img: "img/photos/rows/row-2.jpeg",
    imgTile: "img/photos/tiles/tile-2.jpeg",
  },
  {
    today: "Today",
    date: "9-08-2016",
    likes1: 128,
    comments1: 31,
    likes2: 67,
    comments2: 22,
    uploadDate: "11-04-2016",
    img: "img/photos/rows/row-3.jpeg",
    imgTile: "img/photos/tiles/tile-3.jpeg",
  },
  {
    today: "Today",
    date: "9-08-2016",
    likes1: 128,
    comments1: 31,
    likes2: 67,
    comments2: 22,
    uploadDate: "11-04-2016",
    img: "img/photos/rows/row-4.jpeg",
    imgTile: "img/photos/tiles/tile-4.jpeg",
  },
  {
    today: "Today",
    date: "9-08-2016",
    likes1: 128,
    comments1: 31,
    likes2: 67,
    comments2: 22,
    uploadDate: "11-04-2016",
    img: "img/photos/rows/row-5.jpeg",
    imgTile: "img/photos/tiles/tile-5.jpeg",
  },
  {
    today: "Today",
    date: "9-08-2016",
    likes1: 128,
    comments1: 31,
    likes2: 67,
    comments2: 22,
    uploadDate: "11-04-2016",
    img: "img/photos/rows/row-6.jpeg",
    imgTile: "img/photos/tiles/tile-6.jpeg",
  },
  {
    today: "Today",
    date: "9-08-2016",
    likes1: 128,
    comments1: 31,
    likes2: 67,
    comments2: 22,
    uploadDate: "11-04-2016",
    img: "img/photos/rows/row-7.jpeg",
    imgTile: "img/photos/tiles/tile-7.jpeg",
  },
  {
    today: "Today",
    date: "9-08-2016",
    likes1: 128,
    comments1: 31,
    likes2: 67,
    comments2: 22,
    uploadDate: "11-04-2016",
    img: "img/photos/rows/row-8.jpeg",
    imgTile: "img/photos/tiles/tile-8.jpeg",
  },
  {
    today: "Today",
    date: "9-08-2016",
    likes1: 128,
    comments1: 31,
    likes2: 67,
    comments2: 22,
    uploadDate: "11-04-2016",
    img: "img/photos/rows/row-9.jpeg",
    imgTile: "img/photos/tiles/tile-1.jpeg",
  },
];

const ICON_HEART = `
  <svg
    class="post__meta-icon"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
      2 5.42 4.42 3 7.5 3
      9.24 3 10.91 3.81 12 5.09
      13.09 3.81 14.76 3 16.5 3
      19.58 3 22 5.42 22 8.5
      22 12.28 18.6 15.36 13.45 20.04
      L12 21.35Z"
    />
  </svg>
`;

const ICON_COMMENT = `
  <svg
    class="post__meta-icon post__meta-icon--comment"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="
      M5 3
      H19
      C20.1 3 21 3.9 21 5
      V21
      L16 17
      H5
      C3.9 17 3 16.1 3 15
      V5
      C3 3.9 3.9 3 5 3
      Z
    " />
  </svg>
`;
const postsContainer = document.getElementById("posts");
const loadMoreBtn = document.getElementById("loadMoreBtn");

let visibleCount = 8; // сколько постов уже показано
const PAGE_SIZE = 8;

function ensurePostsCount(requiredCount) {
  while (POSTS.length < requiredCount) {
    const postIndex = POSTS.length % 9;
    POSTS.push({ ...POSTS[postIndex] });
  }
}

function renderPosts(view) {
  // ====== ЕСЛИ СТРАНИЦА В РЕЖИМЕ ПЛИТОК ТО ОТРИСУЕМ 8 КАРТОЧЕК, ЕСЛИ В РЕЖИМЕ СТРОК ТО 9 ======
  const countForView = view === "rows" ? visibleCount + 1 : visibleCount;

  ensurePostsCount(countForView);

  const items = POSTS.slice(0, countForView);

  postsContainer.innerHTML = items
    .map((post) => {
      if (view === "tiles") {
        return `
        <article class="post">
          <div class="post__media"><img src="${post.imgTile}" alt="" loading="lazy"></div>
          <div class="post__info">
            <div>
              <p class="post__date">${post.today}</p>
              <div class="post__meta">
                <span>${ICON_HEART} ${post.likes1}</span>
                <span>${ICON_COMMENT} ${post.comments1}</span>
              </div>
            </div>
            <div>
              <p class="post__date">${post.date}</p>
              <div class="post__meta">
                <span>${ICON_HEART} ${post.likes2}</span>
                <span>${ICON_COMMENT} ${post.comments2}</span>
              </div>
            </div>
          </div>
          <div class="post__upload">
            <span class="post__upload-label">Image upload</span>
            <span class="post__upload-date">${post.uploadDate}</span>
          </div>
        </article>`;
      }
      // rows
      return `
      <article class="post">
        <div class="post__media"><img src="${post.img}" alt="" loading="lazy"></div>
        <div class="post__today">
          <p class="post__date">${post.today}</p>
          <div class="post__meta">
            <span>${ICON_HEART} ${post.likes1}</span>
            <span>${ICON_COMMENT} ${post.comments1}</span>
          </div>
        </div>
        <div class="post__date-block">
          <p class="post__date">${post.date}</p>
          <div class="post__meta">
            <span>${ICON_HEART} ${post.likes2}</span>
            <span>${ICON_COMMENT} ${post.comments2}</span>
          </div>
        </div>
        <div class="post__upload">
          <span class="post__upload-label">Image upload</span>
          <span class="post__upload-date">${post.uploadDate}</span>
        </div>
      </article>`;
    })
    .join("");

  postsContainer.className = `posts posts--${view}`;

  loadMoreBtn.style.display = "";
}

// ====== ПЕРЕКЛЮЧЕНИЕ TILES / ROWS ======
let currentView = "tiles";
const toggleButtons = document.querySelectorAll(".view-toggle__btn");

toggleButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const view = btn.dataset.view;
    if (view === currentView) return;
    currentView = view;

    toggleButtons.forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-selected", b === btn ? "true" : "false");
    });

    renderPosts(currentView);
  });
});

// ====== LOAD MORE ======
loadMoreBtn.addEventListener("click", () => {
  visibleCount += PAGE_SIZE;
  if (visibleCount > POSTS.length) {
    const extra = visibleCount - POSTS.length;
    for (let i = 0; i < extra; i++) {
      POSTS.push(POSTS[i % 9]);
    }
  }
  renderPosts(currentView);
});

// ====== ПЕРВЫЙ РЕНДЕР ======
renderPosts(currentView);

// ====== DATEPICKER (Flatpickr) ======
if (typeof flatpickr !== "undefined") {
  flatpickr("#date-from", {
    dateFormat: "d-m-Y",
    allowInput: false,
  });

  const toPicker = flatpickr("#date-to", {
    dateFormat: "d-m-Y",
    allowInput: false,
  });
  // Значение "09_08_2016" из макета — выставляем явно, не полагаясь на defaultDate
  toPicker.setDate("09-08-2016", true, "d-m-Y");
} else {
  console.warn("Flatpickr не загрузился (проверьте подключение CDN).");
}

// ====== ОЧИСТКА ПОЛЕЙ ДАТЫ ======
document.querySelectorAll(".date-input__clear").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.target);
    if (input && input._flatpickr) {
      input._flatpickr.clear();
    } else if (input) {
      input.value = "";
    }
  });
});
