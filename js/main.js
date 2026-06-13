const popularProducts = [
  {
    title: "Pizza",
    price: "Rs. 190",
    image: "assets/image/img1.png",
    rating: "4.7",
    time: "50-79 min"
  },
  {
    title: "Tandoori Chicken",
    price: "Rs. 184",
    image: "assets/image/img6.png",
    rating: "4.7",
    time: "50-79 min"
  },
  {
    title: "Chilli Chicken",
    price: "Rs. 116",
    image: "assets/image/img7.png",
    rating: "4.7",
    time: "50-79 min"
  },
  {
    title: "Burger",
    price: "Rs. 140",
    image: "assets/image/img8.png",
    rating: "4.7",
    time: "50-79 min"
  },
  {
    title: "Pasta",
    price: "Rs. 170",
    image: "assets/image/img9.png",
    rating: "4.7",
    time: "50-79 min"
  }
];

let currentSlide = 1;

function openRequestDishPage() {
  window.location.href = "request-dish.html";
}

document.addEventListener("DOMContentLoaded", () => {
  setupPopularSlider();
  setupVideoControls();
});

function setupVideoControls() {
  const video = document.getElementById("deliveryVideo");
  const playButton = document.getElementById("videoPlayButton");
  const playIcon = playButton?.querySelector("i");

  if (!video || !playButton || !playIcon) {
    return;
  }

  const updateButton = () => {
    const isPlaying = !video.paused && !video.ended;

    playButton.classList.toggle("is-playing", isPlaying);
    playButton.setAttribute("aria-label", isPlaying ? "Pause video" : "Play video");
    playIcon.className = isPlaying ? "fa-solid fa-pause" : "fa-solid fa-play";
  };

  playButton.addEventListener("click", () => {
    if (video.paused || video.ended) {
      video.play();
    } else {
      video.pause();
    }
  });

  video.addEventListener("play", updateButton);
  video.addEventListener("pause", updateButton);
  video.addEventListener("ended", updateButton);
  updateButton();
}

function setupPopularSlider() {
  const slider = document.getElementById("slider");
  const previousButton = document.querySelector(".left-btn");
  const nextButton = document.querySelector(".right-btn");

  if (!slider) {
    return;
  }

  previousButton?.addEventListener("click", () => {
    currentSlide = getSlideIndex(currentSlide - 1);
    renderPopularSlider(slider);
  });

  nextButton?.addEventListener("click", () => {
    currentSlide = getSlideIndex(currentSlide + 1);
    renderPopularSlider(slider);
  });

  renderPopularSlider(slider);
}

function renderPopularSlider(slider) {
  const previousSlide = getSlideIndex(currentSlide - 1);
  const nextSlide = getSlideIndex(currentSlide + 1);
  const visibleProducts = [
    popularProducts[previousSlide],
    popularProducts[currentSlide],
    popularProducts[nextSlide]
  ];

  slider.innerHTML = "";

  visibleProducts.forEach((item, index) => {
    const card = document.createElement("div");

    card.classList.add("food-card", "popular-card");

    if (index === 1) {
      card.classList.add("active");
    }

    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <div class="card-content">
        <div class="title-price">
          <h4>${item.title}</h4>
          <span>${item.price}</span>
        </div>
        <div class="card-footer">
          <span class="rating">
            <img class="rating-star" src="assets/image/star.png" alt=""> ${item.rating}
          </span>
          <span class="time">${item.time}</span>
          <button class="add-btn" type="button" aria-label="Add ${item.title} to cart">
            <img class="add-cart-icon" src="assets/image/addtocart.png" alt="">
          </button>
        </div>
      </div>
    `;

    slider.appendChild(card);
  });
}

function getSlideIndex(index) {
  return (index + popularProducts.length) % popularProducts.length;
}
