
// ==============================
// 1. SPACE FACT DATABASE
// ==============================

const spaceFacts = [
    "Jupiter is the largest planet in our solar system.",

    "Neptune used to have a giant storm like Jupiter!",

    "Venus is the hottest planet in our solar system.",

    "A day on Venus is longer than its year.",

    "Saturn's rings are made mostly of ice and rocky particles.",

    "Neptune is the farthest planet from the Sun.",

    "The Sun contains more than 99% of the mass of our solar system.",

    "A black hole has gravity so strong that even light cannot escape.",

    "The Milky Way galaxy contains billions of stars.",

    "Earth is the only planet currently known to support life.",

    "Neutron stars are incredibly dense remnants of a massive stars.",

    "A sugar-cube-sized amount of neutron-star material would have an astonishing mass comparable to a mountain!",

    "Some neutron stars rotate hundreds of times per second! Certain neutron stars emit beams of radiation that appear as regular pulses, earning them the name pulsars. Neutron stars with exceptionally powerful magnetic fields are called magnetars.",

    "Galaxies can collide and eventually merge, but their stars rarely collide directly because the distances between stars are enormous.",

    "Much of a galaxy's gravitational influence cannot be explained by the ordinary matter we can see. Scientists believe that an invisible substance called 'dark matter' makes up a significant portion of the matter in the universe.",

    "Many nebulae contain dense regions where gravity pulls gas and dust together, eventually forming new stars and sometimes planetary systems like our Solar system!",

    "A year on Mercury lasts only 88 Earth days.",

    "Venus rotates so slowly that one rotation takes longer than its year.",

    "Jupiter has a moon called Ganymede, which is larger than Mercury.",

    "Saturn's moon Titan has lakes and rivers made of liquid methane and ethane.",

    "Mars has two small moons named Phobos and Deimos.",

    "Uranus is so tilted that it essentially rotates on its side.",

    "Neptune takes about 165 Earth years to orbit the Sun.",

    "Earth's Moon is slowly moving away from our planet.",

    "Jupiter has a faint ring system of its own.",

    "Some moons in our Solar System may have oceans beneath their icy surfaces.",

    "The Sun is a star, and it contains most of the mass in our Solar System.",

    "Sunlight takes about 8 minutes and 20 seconds to reach Earth.",

    "The Milky Way is a barred spiral galaxy.",

    "The Milky Way and Andromeda galaxies are expected to merge in the distant future.",

    "Some stars are much larger than our Sun.",

    "A star's color can reveal its surface temperature.",

    "Blue stars are generally hotter than red stars.",

    "The universe contains billions of galaxies.",

    "Some stars can live for billions of years.",

    "The nearest star system to our Solar System is Alpha Centauri!",

    "The event horizon is not a solid surface. It is the boundary around a black hole beyond which nothing, not even light, can escape."
];


// ==============================
// 2. SELECT HTML ELEMENTS
// ==============================

const factDisplay = document.getElementById("fact-display");
const factButton = document.getElementById("fact-button");


// ==============================
// 3. GENERATE RANDOM FACT
// ==============================

function showRandomFact() {

    const randomIndex = Math.floor(Math.random() * spaceFacts.length);

    const randomFact = spaceFacts[randomIndex];

    factDisplay.textContent = randomFact;

}


// ==============================
// 4. BUTTON EVENT
// ==============================

factButton.addEventListener("click", showRandomFact);
