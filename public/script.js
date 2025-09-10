async function loadNotes() {
  const res = await fetch("/api/notes");
  const notes = await res.json();
  document.getElementById("notes").innerHTML =
    notes.map(n => `<div class="note"><h3>${n.title}</h3><p>${n.text}</p></div>`).join("");
}

document.getElementById("noteForm").addEventListener("submit", async e => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const text = document.getElementById("text").value;
  await fetch("/api/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, text })
  });
  loadNotes();
  e.target.reset();
});

loadNotes();
