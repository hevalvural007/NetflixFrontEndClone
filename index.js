// Tüm slider-container öğelerini seçiyoruz
const sliders = document.querySelectorAll(".slider-container");

sliders.forEach((sliderContainer) => {
  const trendRoll = sliderContainer.querySelector(".trend-roll");
  const leftBtn = sliderContainer.querySelector(".left-btn");
  const rightBtn = sliderContainer.querySelector(".right-btn");

  let currentIndex = 0;
  const totalItems = trendRoll.children.length; // Toplam resim sayısı
  const itemsToShow = 6; // Aynı anda gösterilecek resim sayısı

  function updateSlider() {
    const itemWidth = trendRoll.querySelector(".trend").offsetWidth;
    trendRoll.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
  }

  rightBtn.addEventListener("click", () => {
    if (currentIndex < totalItems - itemsToShow) {
      currentIndex++;
      updateSlider();
    }
  });

  leftBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  });
});
