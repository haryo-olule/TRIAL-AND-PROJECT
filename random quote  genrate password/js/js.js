let quotes = [
  {
    text: "Have you ever noticed how ‘What the hell’ is always the right decision to make?",
    image: "./img/13166.jpg",
    artist: "Terry Johnson",
    genre: "Insignificance",
  },
  {
    text: "Never doubt that a small group of thoughtful, committed citizens can change the world. Indeed, it is the only thing that ever has.",
    image: "./img/61107.jpg",
    artist: "Margaret Mead",
    genre: "Independent",
  },
  {
    text: "We have to dare to be ourselves, however frightening or strange that self may prove to be.",
    image: "./img/13166.jpg",
    artist: "May Sarton",
    genre: "Authenticity",
  },
  {
    text: "All that is gold does not glitter,Not all those who wander are lost",
    image: "./img/656983.jpg",
    artist: "J.R.R. Tolkien",
    genre: "Fantasy",
  },
];

function changeQuote() {
  let randomIndex = Math.floor(Math.random() * quotes.length);
  let h2Element = document.querySelector("h2");
  let pElement = document.querySelector("p.genre");
  let h4Element = document.querySelector("h4#artist"); 
  let imgElement = document.querySelector("img");

  h2Element.textContent = quotes[randomIndex].text;
  pElement.textContent = quotes[randomIndex].genre;
  h4Element.textContent = quotes[randomIndex].artist;
  imgElement.src = quotes[randomIndex].image;
}