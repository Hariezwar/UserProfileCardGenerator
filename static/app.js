// Calls your Flask API and returns { ok, status, data }. It never throws, so one place handles every error.
async function api(method, url, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return { ok: false, status: 0, data: { error: "Cannot reach the server. Is it running?" } };
  }
}

// Picks a readable message from an error reply such as {"error": "..."} or {"errors": {"name": "..."}}.
function errorText(data) {
  if (data && typeof data.error === "string") return data.error;
  if (data && data.errors && typeof data.errors === "object") return Object.values(data.errors).join(" ");
  return "Something went wrong. Please try again.";
}

const form = document.getElementById("profile-form");
const fields = ["name", "bio", "image_url"];
const cardArea = document.getElementById("card-area");
const message = document.getElementById("message");
const bio = document.getElementById("bio");
const createBtn = document.getElementById("create");
const imageUrlInput = document.getElementById("image_url");
const avatarOptions = document.querySelectorAll(".avatar-option");

bio.addEventListener("input", () => {
  document.getElementById("bio-count").textContent = `${bio.value.length} / 280`;
});

for (const field of fields) {
  document.getElementById(field).addEventListener("input", () => {
    document.getElementById(`${field}-error`).textContent = "";
    message.textContent = "";
    message.className = "status-msg";
    updateLivePreview();
  });
}

avatarOptions.forEach((btn) => {
  btn.addEventListener("click", () => {
    const url = btn.dataset.url || "";
    imageUrlInput.value = url;
    document.getElementById("image_url-error").textContent = "";
    avatarOptions.forEach((opt) => opt.classList.remove("selected"));
    btn.classList.add("selected");
    updateLivePreview();
  });
});

function updateLivePreview() {
  const nameVal = document.getElementById("name").value.trim();
  const bioVal = bio.value.trim();
  const urlVal = imageUrlInput.value.trim();

  if (!nameVal && !bioVal && !urlVal) return;

  cardArea.replaceChildren(
    buildCard({
      name: nameVal || "Your Name",
      bio: bioVal || "Your bio will appear here...",
      image_url: urlVal,
    })
  );
}

function clearErrors() {
  for (const f of fields) document.getElementById(`${f}-error`).textContent = "";
  message.textContent = "";
  message.className = "status-msg";
}

function showErrors(errors) {
  for (const [field, text] of Object.entries(errors || {})) {
    const target = document.getElementById(`${field}-error`) || message;
    target.textContent = text;
    if (target === message) {
      message.className = "status-msg error";
    }
  }
}

function buildAvatarFallback(name) {
  const fallback = document.createElement("div");
  fallback.className = "avatar-fallback";
  const initial = (name || "?").trim().charAt(0).toUpperCase() || "?";
  fallback.textContent = initial;
  return fallback;
}

function buildCard(profile) {
  const card = document.createElement("article");
  card.className = "card";

  const avatarWrap = document.createElement("div");
  avatarWrap.className = "card-avatar-wrap";

  if (typeof profile.image_url === "string" && profile.image_url.startsWith("https://")) {
    const img = document.createElement("img");
    img.src = profile.image_url;
    img.alt = profile.name;
    img.addEventListener("error", () => {
      avatarWrap.replaceChildren(buildAvatarFallback(profile.name));
    });
    avatarWrap.appendChild(img);
  } else {
    avatarWrap.appendChild(buildAvatarFallback(profile.name));
  }

  const heading = document.createElement("h3");
  heading.textContent = profile.name;

  const bioText = document.createElement("p");
  bioText.textContent = profile.bio;

  card.append(avatarWrap, heading, bioText);
  return card;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearErrors();

  const body = Object.fromEntries(fields.map((f) => [f, document.getElementById(f).value]));
  createBtn.disabled = true;
  createBtn.textContent = "Creating...";

  try {
    const result = await api("POST", "/profile", body);
    if (result.ok) {
      cardArea.replaceChildren(buildCard(result.data));
      message.textContent = "Profile card created!";
      message.className = "status-msg ok";
    } else if (result.status === 400 && result.data && result.data.errors) {
      showErrors(result.data.errors);
    } else {
      message.textContent = errorText(result.data);
      message.className = "status-msg error";
    }
  } finally {
    createBtn.disabled = false;
    createBtn.textContent = "Create Profile Card";
  }
});
