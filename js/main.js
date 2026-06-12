const foodGridProducts = [
  {
    title: "Home made pizza",
    price: "Rs. 190",
    image: "assets/image/img1.png",
    rating: "4.7",
    time: "50-79 min"
  },
  {
    title: "Home made pizza",
    price: "Rs. 123",
    image: "assets/image/img2.png",
    rating: "4.7",
    time: "50-79 min"
  },
  {
    title: "Home made pizza",
    price: "Rs. 190",
    image: "assets/image/img3.png",
    rating: "4.7",
    time: "50-79 min"
  },
  {
    title: "Home made pizza",
    price: "Rs. 190",
    image: "assets/image/img4.png",
    rating: "4.7",
    time: "50-79 min"
  }
];

const popularProducts = [
  {
    title: "Pizza",
    price: "Rs. 190",
    image: "assets/image/img1.png"
  },
  {
    title: "Tandoori Chicken",
    price: "Rs. 184",
    image: "assets/image/img6.png"
  },
  {
    title: "Chilli Chicken",
    price: "Rs. 116",
    image: "assets/image/img7.png"
  },
  {
    title: "Burger",
    price: "Rs. 140",
    image: "assets/image/img8.png"
  },
  {
    title: "Pasta",
    price: "Rs. 170",
    image: "assets/image/img9.png"
  }
];

let currentSlide = 1;

function openRequestDishPage() {
  window.location.href = "request-dish.html";
}

document.addEventListener("DOMContentLoaded", () => {
  renderFoodGrid();
  setupQuantityControls();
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

function renderFoodGrid() {
  const foodGrid = document.getElementById("foodGrid");

  if (!foodGrid) {
    return;
  }

  foodGrid.innerHTML = foodGridProducts.map(product => `
    <div class="food-card">
      <img src="${product.image}" alt="${product.title}">

      <div class="card-content">
        <div class="title-price">
          <h4>${product.title}</h4>
          <span>${product.price}</span>
        </div>

        <div class="card-footer">
          <span>Star ${product.rating}</span>
          <span>${product.time}</span>
        </div>
      </div>
    </div>
  `).join("");
}

function setupQuantityControls() {
  document.querySelectorAll(".quantity").forEach(quantityBox => {
    const value = quantityBox.querySelector("span");
    const minus = quantityBox.children[0];
    const plus = quantityBox.children[2];

    if (!value || !minus || !plus) {
      return;
    }

    let count = Number(value.textContent) || 1;

    plus.addEventListener("click", () => {
      count++;
      value.textContent = count;
    });

    minus.addEventListener("click", () => {
      if (count > 1) {
        count--;
        value.textContent = count;
      }
    });
  });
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

    card.classList.add("food-card");

    if (index === 1) {
      card.classList.add("active");
    }

    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <div class="card-content">
        <h4>${item.title}</h4>
        <p>${item.price}</p>
      </div>
    `;

    slider.appendChild(card);
  });
}

function getSlideIndex(index) {
  return (index + popularProducts.length) % popularProducts.length;
}
