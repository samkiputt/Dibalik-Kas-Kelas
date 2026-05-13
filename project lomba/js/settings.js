/* SETTINGS */
function openSettings() {
  document.getElementById("settings").classList.add("active");
}

function closeSettings() {
  document.getElementById("settings").classList.remove("active");
}

/* EXIT */
function exitGame() {
  alert("Keluar game");
}

/* VOLUME */
window.onload = function () {
  const slider = document.getElementById("volume");
  const text = document.getElementById("volumeValue");

  slider.oninput = function () {
    text.innerText = this.value + "%";
  };
};