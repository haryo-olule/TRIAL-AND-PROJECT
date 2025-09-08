/* const name = ["Spongebob", "Patrick", "Squidward", "Sandy"];

const playerData = [
  {
    name: "Mbappé",
    position: "Forward",
    goals: 27,
    clubsPlayed: ["AS Monaco", "Paris Saint-Germain", "Real Madrid"],
  },
];

const playerJson = JSON.stringify(playerData, null, 2);
const nameJson = JSON.stringify(name, null, 2);

console.log("✅ Name Array:", name);
console.log("📦 Name as JSON:\n", nameJson);

console.log("🧠 Player Data (Array of Object):", playerData);
console.log("📦 Player JSON:\n", playerJson);

const squad = [
  {
    name: "Mbappé",
    position: "Forward",
    goals: 27,
    clubsPlayed: ["AS Monaco", "PSG", "Real Madrid"],
  },
  {
    name: "Haaland",
    position: "Striker",
    goals: 36,
    clubsPlayed: ["Molde", "RB Salzburg", "Dortmund", "Man City"],
  },
  {
    name: "Vinícius Júnior",
    position: "Winger",
    goals: 18,
    clubsPlayed: ["Flamengo", "Real Madrid"],
  },
  {
    name: "Jude Bellingham",
    position: "Midfielder",
    goals: 15,
    clubsPlayed: ["Birmingham City", "Borussia Dortmund", "Real Madrid"],
  },
  {
    name: "Bukayo Saka",
    position: "Winger",
    goals: 14,
    clubsPlayed: ["Arsenal"],
  },
];

const squadJson = JSON.stringify(squad, null, 2);

console.log("📦 Squad JSON string:\n", squadJson);
console.log("🧑‍🤝‍🧑 Squad JavaScript object:", squad);
*/
// Fetch data from person.json/*
/*console.log("🔸 Fetching data from person.json...");

fetch("./person.json")
  .then((res) => res.json())
  .then((data) => {
    console.log("📥 Player Data:", data);

    console.log("👤 Name:", data.name);
    console.log("📍 Position:", data.position);
    console.log("⚽ Goals:", data.goals);

    console.log("🏟️ Clubs Played:");
    data.clubsPlayed.forEach((club) => {
      console.log(" -", club);
    });
  })
  .catch((err) => {
    console.error("❌ Error fetching person.json:", err);
  });

fetch("./squad.json")
  .then((res) => res.json())
  .then((data) => {
    console.log("📦 Squad JSON:\n", data);

    // Show forwards
    data
      .filter((player) => player.position === "Forward")
      .forEach((player) => {
        console.log("📍 Forward Player:", player.name);
      });

    // Show all players (already have names)
    data
      .filter((player) => player.name)
      .forEach((player) => {
        console.log("⚽ Player:", player.name);
      });

    // Show players whose name includes "Mbappé"
    data
      .filter((player) => player.name.includes("a"))
      .forEach((player) => {
        console.log("🎯 Match Found:", player.name);
      });

    let sortgoal = data.sort((a, b) => b.goals - a.goals);
    sortgoal.forEach((player) => {
      console.log("🏆 Top Scorer:", player.name, "with", player.goals, "goals");
    });
  })

  .catch((err) => {
    console.error("❌ Error fetching squad:", err);
  });

const firstText = document.querySelector("#firstText");
const lastText = document.querySelector("#lastText");
const submitBtn = document.querySelector("#submitBtn");
const cookieBtn = document.querySelector("#cookieBtn");

function setCookie(name, value, daysToLive) {
  const date = new Date();
  date.setTime(date.getTime() + daysToLive * 24 * 60 * 60 * 1000);
  const expires = "expires=" + date.toUTCString();
  document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookkies(name) {
  const cDecoded = decodeURIComponent(document.cookie);
  const cArr = cDecoded.split("; ");
  let result = null;
  cArr.forEach((element) => {
    if (element.indexOf(name + "=") === 0) {
      result = element.substring(name.length + 1);
    }
  });
  return result;
}

submitBtn.addEventListener("click", () => {
  setCookie("firstName", firstText.value, 365);
  setCookie("lastName", lastText.value, 365);
  alert("✅ Cookies Set!");
});

cookieBtn.addEventListener("click", () => {
  const fname = getCookkies("firstName");
  const lname = getCookkies("lastName");
  alert(`🍪 Cookies:\nFirst Name: ${fname}\nLast Name: ${lname}`);
});
*/
/*
const search = document.getElementById("search");
const pokemonNameInput = document.getElementById("PokemonName");
const pokemonImage = document.getElementById("pokemonImage");
const pokeName = document.getElementById("pokeName");

search.addEventListener("click", () => {
  async function fetchData() {
    const pokemonName = pokemonNameInput.value.trim().toLowerCase();

    if (!pokemonName) {
      alert("⚠️ Please enter a Pokémon name.");
      return;
    }

    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
      );

      if (!response.ok) {
        throw new Error(
          `❌ Could not fetch data: ${response.status} ${response.statusText}`
        );
      }

      const data = await response.json();

      if (data.sprites.front_default) {
        pokemonImage.src = data.sprites.front_default;
        pokemonImage.style.display = "block";
      } else {
        pokemonImage.style.display = "none";
        alert("⚠️ No image available for this Pokémon.");
      }
;
      console.log("📦 Pokémon Name:", data.name);
    } catch (error) {
      pokemonImage.style.display = "none";
      pokeName.textContent = "";
      alert("🚨 Error fetching Pokémon data. Please check the name.");
      console.error("Error:", error.message);
    }
  }

  fetchData();
}); */

