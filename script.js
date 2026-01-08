const textSection = document.getElementById("text-section");
const button = document.getElementById("btn");

let rizzes = [
  "roses are red violets are blue baby girl dey wii me lemme make you my boo",
  "I for like give you one of my kindneys but na only one dey",
  "make ur dad dey wii me na",
];

button.addEventListener("click", () => {
  textSection.classList.remove("fade");

  let randomIndex = Math.floor(Math.random() * rizzes.length);
  textSection.textContent = rizzes[randomIndex];

  void textSection.offsetWidth;

  textSection.classList.add("fade");
});
