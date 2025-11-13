async function loadAnnouncements() {
  try {
    const response = await fetch("announcements.json");
    const announcements = await response.json();
    displayAnnouncements(announcements);
  } catch (error) {
    console.error("Error loading announcements:", error);
  }
}

function displayAnnouncements(data) {
  const container = document.getElementById("announcements");
  container.innerHTML = "";

  data.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("announcement");

    // Highlight important announcements
    if (item.important) {
      card.style.borderLeft = "6px solid #ff6600";
      card.style.backgroundColor = "#fff8f2";
    }

    card.innerHTML = `
      <h3>${item.title}</h3>
      <p>${item.message}</p>
      <div class="date">📅 ${new Date(item.date).toDateString()}</div>
      <div class="category">Category: ${item.category}</div>
    `;

    container.appendChild(card);
  });
}

loadAnnouncements();
