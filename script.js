const killers = [
  {
    name: "The Cartoon",
    franchise: "Bendy and the Ink Machine",
    category: "game",
    powerName: "Demon's Domain",
    powerDescription:
      "Multiple cutouts appear in the map, letting the Ink Demon see survivors anywhere. The Ink Demon can also teleport near them and grab survivors with ink eruptions from the ground.",
    costumes: [
      {
        label: "Default (Deformed Demon)",
        description:
          "A deformed attempt at the cartoon posterboy Bendy the Dancing Demon.",
        image: "Ink Demon Default.jpg"
      },
      {
        label: "Uncomplete Form",
        description: "A uncomplete but still grinning form of the lord of the dark Puddles.",
        image: "Ink Demon Very Rare 2.png"
      },

      {
        label: "Royale Attire",
        description: "a tux and tie for the Ink Demon to battle amoung his subjects.",
        image: "Ink Demon Very Rare.jpg"
      },

      {
        label: "First Attempt",
        description: "A first attempt at creating life like characters, but it was too deformed to be used.",
        image: "Ink Demon Very Rare 3.png"
      },

      {
        label: "Evolved Form",
        description: "When the cycle was held in place for too long, the Ink Demon evolved into a more demonic and powerful form.",
        image: "Ink Demon Legendary.webp"
      },

      {
        label: "Cartoon Facade",
        description: "A cartoonish appearance for the Ink Demon, resembling the original posterboy design with a terrifying twist inside.",
        image: "Ink Demon Viceral.png"
      }
    ]
  }
];

const grid = document.querySelector("#killer-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const savedImages = JSON.parse(localStorage.getItem("killerConceptImages") || "{}");

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function renderKillers(filter = "all") {
  grid.innerHTML = "";

  killers
    .filter((killer) => filter === "all" || killer.category === filter)
    .forEach((killer, killerIndex) => {
      const card = document.createElement("article");
      card.className = "killer-card";

      const firstCostume = killer.costumes[0];
      const savedImage = savedImages[`${killerIndex}-0`];
      const initialImage = savedImage || firstCostume.image;

      card.innerHTML = `
        <div class="card-image-wrapper">
          <img
            class="killer-image"
            src="${escapeHtml(initialImage)}"
            alt="${escapeHtml(killer.name)}"
          >
          <span class="franchise-badge">${escapeHtml(killer.franchise)}</span>
        </div>
        <div class="card-content">
          <div class="killer-title">
            <h2>${escapeHtml(killer.name)}</h2>
            <span>${escapeHtml(killer.franchise)}</span>
          </div>
          <div class="power-box">
            <h3>Power: ${escapeHtml(killer.powerName)}</h3>
            <p>${escapeHtml(killer.powerDescription)}</p>
          </div>
          <div class="costume-section">
            <label>Costumes</label>
            <div class="costume-buttons"></div>
            <p class="costume-desc">${escapeHtml(firstCostume.description)}</p>
            <label class="image-upload">
              Upload costume image
              <input type="file" accept="image/*" class="image-input">
            </label>
          </div>
        </div>
      `;

      const costumeButtons = card.querySelector(".costume-buttons");
      const costumeDescription = card.querySelector(".costume-desc");
      const killerImage = card.querySelector(".killer-image");
      const imageInput = card.querySelector(".image-input");

      killer.costumes.forEach((costume, costumeIndex) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "costume-btn";
        button.textContent = costume.label;

        if (costumeIndex === 0) button.classList.add("active");

        button.addEventListener("click", () => {
          costumeButtons.querySelectorAll(".costume-btn").forEach((item) => {
            item.classList.remove("active");
          });
          button.classList.add("active");
          costumeDescription.textContent = costume.description;
          killerImage.src = savedImages[`${killerIndex}-${costumeIndex}`] ||
            costume.image ||
            "";
        });

        costumeButtons.appendChild(button);
      });

      imageInput.addEventListener("change", (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
          const activeButton = costumeButtons.querySelector(".costume-btn.active");
          const costumeIndex = [...costumeButtons.children].indexOf(activeButton);

          savedImages[`${killerIndex}-${costumeIndex}`] = reader.result;
          localStorage.setItem("killerConceptImages", JSON.stringify(savedImages));
          killerImage.src = reader.result;
        };
        reader.readAsDataURL(file);
      });

      killerImage.addEventListener("error", () => {
        killerImage.removeAttribute("src");
        killerImage.alt = "Image not found";
      });

      grid.appendChild(card);
    });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderKillers(button.dataset.filter);
  });
});

renderKillers();