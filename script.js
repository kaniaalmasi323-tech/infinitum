
const planets = {
  sun: {
    name: "THE SUN ☀",
    description: "The Sun is the star at the center of our Solar System.",
    diameter: "1,392,700 km",
    distance: "0 km",
    year: "About 225–250 million years around the Milky Way",
    temperature: "About 5,500°C at the surface",
    moons: "0"
  },

  mercury: {
    name: "MERCURY ☿",
    description: "Mercury is the smallest planet and the closest planet to the Sun.",
    diameter: "4,879 km",
    distance: "57.9 million km",
    year: "88 Earth days",
    temperature: "About 167°C average",
    moons: "0"
  },

  venus: {
    name: "VENUS ♀",
    description: "Venus has a very thick atmosphere and is the hottest planet.",
    diameter: "12,104 km",
    distance: "108.2 million km",
    year: "225 Earth days",
    temperature: "About 464°C average",
    moons: "0"
  },

  earth: {
    name: "EARTH 🌍",
    description: "Earth is our home planet and the only known world with life.",
    diameter: "12,742 km",
    distance: "149.6 million km",
    year: "365.25 days",
    temperature: "About 15°C average",
    moons: "1"
  },

  mars: {
    name: "MARS ♂",
    description: "Mars is known as the Red Planet.",
    diameter: "6,779 km",
    distance: "227.9 million km",
    year: "687 Earth days",
    temperature: "About -65°C average",
    moons: "2"
  },

  jupiter: {
    name: "JUPITER ♃",
    description: "Jupiter is the largest planet in our Solar System.",
    diameter: "139,820 km",
    distance: "778.6 million km",
    year: "About 11.86 Earth years",
    temperature: "About -110°C at cloud tops",
    moons: "Many known moons"
  },

  saturn: {
    name: "SATURN ♄",
    description: "Saturn is famous for its magnificent rings.",
    diameter: "116,460 km",
    distance: "1.43 billion km",
    year: "About 29.45 Earth years",
    temperature: "About -140°C at cloud tops",
    moons: "Many known moons"
  },

  uranus: {
    name: "URANUS ♅",
    description: "Uranus is an ice giant that rotates on its side.",
    diameter: "50,724 km",
    distance: "2.87 billion km",
    year: "About 84 Earth years",
    temperature: "About -195°C at cloud tops",
    moons: "Many known moons"
  },

  neptune: {
    name: "NEPTUNE ♆",
    description: "Neptune is the farthest planet from the Sun.",
    diameter: "49,244 km",
    distance: "4.50 billion km",
    year: "About 165 Earth years",
    temperature: "About -200°C at cloud tops",
    moons: "Many known moons"
  }
};

function showObject(id) {
  const planet = planets[id];

  if (!planet) return;

  document.getElementById("home").hidden = true;

  const panel = document.getElementById("object-panel");
  const content = document.getElementById("object-content");

  content.innerHTML = `
    <p class="eyebrow">SOLAR SYSTEM EXPLORATION</p>
    <h2>${planet.name}</h2>
    <p>${planet.description}</p>

    <h3>SCIENTIFIC FACTS</h3>

    <p><strong>Diameter:</strong> ${planet.diameter}</p>
    <p><strong>Distance from Sun:</strong> ${planet.distance}</p>
    <p><strong>Orbital period:</strong> ${planet.year}</p>
    <p><strong>Temperature:</strong> ${planet.temperature}</p>
    <p><strong>Known moons:</strong> ${planet.moons}</p>
  `;

  panel.hidden = false;
}

function showHome() {
  document.getElementById("object-panel").hidden = true;
  document.getElementById("home").hidden = false;
}
