// ===================================================
// STORY ENGINE
// ===================================================

let currentSceneIndex = 0;

let trust = 50;
let evidence = 0;
let pressure = 0;

let typewriterTimer = null;
let isTyping = false;

let kasChecked = 0;
let kasNextScene = null;

// ===================================================
// SCREEN
// ===================================================

const screens = {

  menu      : document.getElementById("menu"),

  intro     : document.getElementById("intro"),

  game      : document.getElementById("game"),

  kasGame   : document.getElementById("kasGame"),

  buktiGame : document.getElementById("buktiGame"),

};

// ===================================================
// ELEMENT
// ===================================================

const charNameEl   = document.getElementById("char-name");

const dialogTextEl = document.getElementById("dialog-text");

const choicesEl    = document.getElementById("choices");

const characterImg = document.querySelector(".character");

const trustBar    = document.getElementById("trustBar");

const evidenceBar = document.getElementById("evidenceBar");

const pressureBar = document.getElementById("pressureBar");

// ===================================================
// SHOW SCREEN
// ===================================================

function showScreen(name) {

  Object.keys(screens).forEach(key => {

    screens[key].classList.remove("active");

  });

  screens[name].classList.add("active");

}

// ===================================================
// START GAME
// ===================================================

function startGame() {

  trust = 50;

  evidence = 0;

  pressure = 0;

  updateBars();

  showScreen("game");

  loadScene(0);

}

// ===================================================
// LOAD SCENE
// ===================================================

function loadScene(index) {

  currentSceneIndex = index;

  const scene = SCENES[index];

  if (!scene) return;

  // ===================================================
  // BACKGROUND
  // ===================================================

  const bg = document.querySelector(".game-bg");

  if (bg && scene.bg) {

    bg.src = scene.bg;

  }

  // ===================================================
  // CHARACTER
  // ===================================================

  if (scene.chars && scene.chars.length > 0) {

    characterImg.src = scene.chars[0].sprite;

    characterImg.style.display = "block";

  } else {

    characterImg.style.display = "none";

  }

  // ===================================================
  // SPEAKER
  // ===================================================

  charNameEl.textContent = scene.speaker || "";

  // ===================================================
  // RESET
  // ===================================================

  dialogTextEl.textContent = "";

  choicesEl.innerHTML = "";

  // ===================================================
  // TYPEWRITER
  // ===================================================

  typewriter(

    dialogTextEl,

    scene.text || "",

    30,

    () => {

      // ===================================================
      // CHOICES
      // ===================================================

      if (scene.choices) {

        renderChoices(scene.choices);

        return;

      }

      // ===================================================
      // MINI GAME
      // ===================================================

      if (scene.miniGame) {

        // ===================================================
        // MINI GAME KAS
        // ===================================================

        if (scene.miniGame === "kas") {

          initKasGame(scene);

          return;

        }

      }

      // ===================================================
      // NEXT SCENE
      // ===================================================

      if (scene.goto) {

        // ===================================================
        // CREDITS
        // ===================================================

        if (scene.goto === "__credits__") {

          return;

        }

        const nextIndex = SCENES.findIndex(

          s => s.id === scene.goto

        );

        if (nextIndex !== -1) {

          setTimeout(() => {

            loadScene(nextIndex);

          }, 1200);

        }

      }

    }

  );

  updateBars();

}

// ===================================================
// TYPEWRITER
// ===================================================

function typewriter(el, text, speed, callback) {

  clearTimeout(typewriterTimer);

  isTyping = true;

  el.textContent = "";

  let i = 0;

  function tick() {

    if (i < text.length) {

      el.textContent += text[i];

      i++;

      typewriterTimer = setTimeout(

        tick,

        speed

      );

    } else {

      isTyping = false;

      if (callback) {

        callback();

      }

    }

  }

  tick();

}

// ===================================================
// CHOICES
// ===================================================

function renderChoices(list) {

  choicesEl.innerHTML = "";

  list.forEach(choice => {

    const btn = document.createElement("button");

    btn.textContent = choice.text;

    btn.onclick = () => {

      // ===================================================
      // EFFECT
      // ===================================================

      if (choice.effect) {

        trust += choice.effect.trust || 0;

        evidence += choice.effect.evidence || 0;

        pressure += choice.effect.pressure || 0;

        updateBars();

      }

      // ===================================================
      // NEXT
      // ===================================================

      const nextIndex = SCENES.findIndex(

        s => s.id === choice.goto

      );

      if (nextIndex !== -1) {

        loadScene(nextIndex);

      }

    };

    choicesEl.appendChild(btn);

  });

}

// ===================================================
// STATUS BAR
// ===================================================

function updateBars() {

  trustBar.style.width = trust + "%";

  evidenceBar.style.width = evidence + "%";

  pressureBar.style.width = pressure + "%";

}

// ===================================================
// MINI GAME KAS
// ===================================================

function initKasGame(scene) {

  kasChecked = 0;

  kasNextScene = scene.goto;

  showScreen("kasGame");

  // ===================================================
  // BACKGROUND MINI GAME
  // ===================================================

  const kasScreen = document.getElementById("kasGame");

  kasScreen.style.background =
    `url("${scene.bg}") center center / cover no-repeat`;

  kasScreen.style.backgroundSize = "cover";

  // ===================================================
  // TABLE
  // ===================================================

  const table = document.querySelector(".kas-table");

  table.innerHTML = `
  
    <tr>
      <th>No</th>
      <th>Keterangan</th>
      <th>Nominal</th>
    </tr>

  `;

  // ===================================================
  // DATA
  // ===================================================

  KAS_DATA.forEach(row => {

    const tr = document.createElement("tr");

    tr.innerHTML = `
    
      <td>${row.no}</td>
      <td>${row.ket}</td>
      <td>${row.nominal}</td>
    
    `;

    tr.onclick = () => {

      // ===================================================
      // ANTI DOUBLE CLICK
      // ===================================================

      if (

        tr.classList.contains("correct") ||

        tr.classList.contains("wrong")

      ) {

        return;

      }

      // ===================================================
      // CHECK
      // ===================================================

      if (row.error) {

        tr.classList.add("correct");

        evidence += 20;

      } else {

        tr.classList.add("wrong");

      }

      kasChecked++;

      updateBars();

      // ===================================================
      // FINISH
      // ===================================================

      if (kasChecked >= KAS_DATA.length) {

        setTimeout(() => {

          endKasGame();

        }, 1000);

      }

    };

    table.appendChild(tr);

  });

}

// ===================================================
// END MINI GAME
// ===================================================

function endKasGame() {

  showScreen("game");

  // ===================================================
  // NEXT SCENE
  // ===================================================

  const nextIndex = SCENES.findIndex(

    s => s.id === kasNextScene

  );

  if (nextIndex !== -1) {

    loadScene(nextIndex);

  }

}

// ===================================================
// ENDING
// ===================================================

function checkEnding() {

  if (evidence >= 20) {

    const good = SCENES.findIndex(

      s => s.id === "ending_good"

    );

    loadScene(good);

  } else {

    const bad = SCENES.findIndex(

      s => s.id === "ending_bad"

    );

    loadScene(bad);

  }

}