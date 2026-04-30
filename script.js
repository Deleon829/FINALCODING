let photoCount = 0;

function addPhoto() {
  photoCount++;
  document.getElementById("count").textContent = photoCount;
}
function saveNote() {
  let note = document.getElementById("noteInput").value;

function resetCount() {
  photoCount = 0;
  document.getElementById("count").textContent = photoCount;
}

  fetch("notes.json")
    .then(response => response.json())
    .then(data => {
      data.note = note;
      document.getElementById("savedNote").textContent = "Saved: " + data.note;
    });


}