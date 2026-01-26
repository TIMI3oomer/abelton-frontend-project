document.addEventListener("DOMContentLoaded", function () {
  const placeholder = document.getElementById("video-placeholder");
  const iframe = document.getElementById("video-iframe");

  if (placeholder && iframe) {
    placeholder.addEventListener("click", function () {
      const videoId = "9SbnhgjeyXA";
      iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
      iframe.style.display = "block";
      placeholder.style.display = "none";
    });
  }
});
