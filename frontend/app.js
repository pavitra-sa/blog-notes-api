let token = "";

// REGISTER
async function register() {
  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch("http://localhost:5000/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password })
  });

  const data = await res.json();
  document.getElementById("msg").innerText = data.msg;

  if (res.ok) {
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1000);
  }
}

// LOGIN
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (!res.ok) {
    document.getElementById("msg").innerText = data.msg;
    return;
  }

  token = data.token;
  localStorage.setItem("token", token);

  window.location.href = "notes.html";
}

// ADD NOTE
async function addNote() {
  const token = localStorage.getItem("token");

  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  await fetch("http://localhost:5000/api/notes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": token
    },
    body: JSON.stringify({ title, content })
  });

  alert("Note added");
  loadNotes();
}

// LOAD NOTES
async function loadNotes() {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:5000/api/notes", {
    headers: { "Authorization": token }
  });

  const data = await res.json();

  const container = document.getElementById("notes");
  container.innerHTML = "";

  data.forEach((n, index) => {
    const div = document.createElement("div");
    div.className = "note-card";

    // stagger animation effect
    div.style.animationDelay = `${index * 0.05}s`;

    div.innerHTML = `
      <div>
        <div class="note-title">${n.title}</div>
        <div class="note-content">${n.content}</div>
      </div>

      <button class="delete-btn" onclick="deleteNote(${n.id})">
        Delete
      </button>
    `;

    container.appendChild(div);
  });
}

// DELETE NOTE
async function deleteNote(id) {
  const token = localStorage.getItem("token");

  await fetch(`http://localhost:5000/api/notes/${id}`, {
    method: "DELETE",
    headers: { "Authorization": token }
  });

  loadNotes();
}