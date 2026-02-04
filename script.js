 const track = document.getElementById("exhibitionTrack");
  const cardWidth = 230 + 26; // card width + gap
  let currentPosition = 0;

  function slideRight() {
    const maxScroll = track.scrollWidth - track.parentElement.offsetWidth;
    currentPosition += cardWidth;
    if (currentPosition > maxScroll) currentPosition = maxScroll;
    track.style.transform = `translateX(-${currentPosition}px)`;
  }

  function slideLeft() {
    currentPosition -= cardWidth;
    if (currentPosition < 0) currentPosition = 0;
    track.style.transform = `translateX(-${currentPosition}px)`;
  }
  


   document.addEventListener("DOMContentLoaded", function () {
    const scrollBtn = document.getElementById("scrollTopBtn");

    window.addEventListener("scroll", function () {
      if (document.documentElement.scrollTop > 200 || document.body.scrollTop > 200) {
        scrollBtn.style.display = "flex";
      } else {
        scrollBtn.style.display = "none";
      }
    });

    scrollBtn.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  });