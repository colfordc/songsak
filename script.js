
document.addEventListener("DOMContentLoaded", function () {
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = lightbox.querySelector("img");
  const prevButton = lightbox.querySelector(".prev");
  const nextButton = lightbox.querySelector(".next");

  // Collect images in the order they appear on the page
  const images = Array.from(
    document.querySelectorAll("#gallery img, .grid img")
  );

  let currentIndex = 0;

  function showImage(index) {
    currentIndex = (index + images.length) % images.length;
    lightboxImage.src = images[currentIndex].src;
    lightboxImage.alt = images[currentIndex].alt;
  }

  function openLightbox(index) {
    showImage(index);
    lightbox.classList.add("active");
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
  }

  // Open an image when clicked
  images.forEach((img, index) => {
    img.addEventListener("click", function () {
      openLightbox(index);
    });
  });

  // Navigate with the arrows
  prevButton.addEventListener("click", function (event) {
    event.stopPropagation();
    showImage(currentIndex - 1);
  });

  nextButton.addEventListener("click", function (event) {
    event.stopPropagation();
    showImage(currentIndex + 1);
  });

  // Navigate with keyboard arrow keys; Escape closes
  document.addEventListener("keydown", function (event) {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "ArrowLeft") {
      showImage(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      showImage(currentIndex + 1);
    } else if (event.key === "Escape") {
      closeLightbox();
    }
  });

  // Clicking the background closes the image
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
});
