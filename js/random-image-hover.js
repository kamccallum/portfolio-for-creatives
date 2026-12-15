import $ from "https://esm.sh/jquery@4.0.0";

// Random image on hover
const images = ["./assets/hero-random/0988.jpg", "./assets/hero-random/6215.png", "./assets/hero-random/6868.jpg", "./assets/hero-random/landscape.png"];

let previousImage = "";

function getRandomImage() {
  let image;

  do {
    const index = Math.floor(Math.random() * images.length);
    image = images[index];
  } while (image === previousImage);

  previousImage = image;
  return image;
}

$("#image-wrapper").mouseenter(function () {
  $("#image").attr("src", getRandomImage());
});
