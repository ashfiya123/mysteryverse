/* =========================
   GLOBAL ELEMENTS
========================= */
const startScreen = document.getElementById("startScreen");
const startBtn = document.getElementById("startBtn");
const level2Btn = document.getElementById("level2Btn");
const level3Btn = document.getElementById("level3Btn");
const continueBtn = document.getElementById("continueBtn");
const resetSaveBtn = document.getElementById("resetSaveBtn");
const bgMusic = document.getElementById("bgMusic");
const clickSound = document.getElementById("clickSound");

/* =========================
   GAME STATE
========================= */
let inventory = [];
let sanity = 100;
let currentCheckpoint = null;

/* =========================
   ITEM DESCRIPTIONS
========================= */
const itemDescriptions = {
  "Rusty Key": "An old iron key hidden behind the clock in Room 1.",
  "Diary Page": "A torn diary page found in the secret room. It mentions the basement and the number 214.",
  "Old Photograph": "A faded family photograph found in the basement. The faces are scratched out.",
  "Hospital Keycard": "A hospital keycard labelled Ward 03.",
  "Patient File": "A disturbing medical file from the abandoned hospital.",
  "Forest Lantern": "An old lantern found near the forest shrine.",
  "Ritual Note": "A note describing a ritual hidden in the forest cabin."
};

/* =========================
   START BUTTONS
========================= */
if (startBtn) {
  startBtn.addEventListener("click", () => {
    playClick();
    startMusic();
    resetGameState();
    showIntro();
  });
}

if (level2Btn) {
  level2Btn.addEventListener("click", () => {
    playClick();
    startMusic();
    resetGameState();
    showLevel2Intro();
  });
}

if (level3Btn) {
  level3Btn.addEventListener("click", () => {
    playClick();
    startMusic();
    resetGameState();
    showLevel3Intro();
  });
}

if (continueBtn) {
  continueBtn.addEventListener("click", () => {
    playClick();
    startMusic();
    continueSavedGame();
  });
}

if (resetSaveBtn) {
  resetSaveBtn.addEventListener("click", () => {
    playClick();
    localStorage.removeItem("mysteryverse_save");
    alert("Saved progress deleted.");
  });
}

/* =========================
   AUDIO
========================= */
function playClick() {
  if (!clickSound) return;
  clickSound.currentTime = 0;
  clickSound.play().catch(() => {});
}

function startMusic() {
  if (!bgMusic) return;
  bgMusic.volume = 0.35;
  bgMusic.play().catch(() => {});
}

/* =========================
   TYPEWRITER EFFECT
========================= */
function typeText(element, text, speed = 25) {
  if (!element) return;
  element.textContent = "";
  let i = 0;

  const timer = setInterval(() => {
    element.textContent += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(timer);
  }, speed);
}

/* =========================
   GAME RESET
========================= */
function resetGameState() {
  inventory = [];
  sanity = 100;
  currentCheckpoint = null;
}

/* =========================
   SAVE SYSTEM
========================= */
function saveGame(checkpointName) {
  currentCheckpoint = checkpointName;

  const saveData = {
    checkpoint: checkpointName,
    inventory,
    sanity
  };

  localStorage.setItem("mysteryverse_save", JSON.stringify(saveData));
}

function continueSavedGame() {
  const raw = localStorage.getItem("mysteryverse_save");

  if (!raw) {
    alert("No saved progress found.");
    return;
  }

  const saveData = JSON.parse(raw);
  inventory = saveData.inventory || [];
  sanity = saveData.sanity || 100;
  currentCheckpoint = saveData.checkpoint || null;

  if (!currentCheckpoint) {
    alert("Save file is broken.");
    return;
  }

  const map = {
    level1_intro: showIntro,
    level1_room1: showFirstRoom,
    level1_room2: showSecretRoom,
    level1_basement: showDiaryPageScene,
    level2_intro: showLevel2Intro,
    level2_room1: showLevel2Room1,
    level2_room2: showLevel2Room2,
    level3_intro: showLevel3Intro,
    level3_room1: showLevel3Room1,
    level3_room2: showLevel3Room2
  };

  if (map[currentCheckpoint]) {
    map[currentCheckpoint]();
  } else {
    alert("Could not load saved checkpoint.");
  }
}

/* =========================
   INVENTORY
========================= */
function addItem(itemName) {
  if (!inventory.includes(itemName)) {
    inventory.push(itemName);
  }
}

function renderInventory() {
  return `
    <div class="inventory-box">
      <div class="inventory-title">Inventory</div>
      ${
        inventory.length === 0
          ? `<div class="inventory-empty">Empty</div>`
          : inventory.map(item => `
              <div class="inventory-item" data-item="${item}">
                ${item}
              </div>
            `).join("")
      }
    </div>
  `;
}

function attachInventoryEvents() {
  const items = document.querySelectorAll(".inventory-item");
  items.forEach(item => {
    item.addEventListener("click", () => {
      const itemName = item.getAttribute("data-item");
      showItemPopup(itemName);
    });
  });
}

function showItemPopup(itemName) {
  const desc = itemDescriptions[itemName] || "No description available.";

  const oldPopup = document.querySelector(".item-popup-overlay");
  if (oldPopup) oldPopup.remove();

  const overlay = document.createElement("div");
  overlay.className = "item-popup-overlay";

  overlay.innerHTML = `
    <div class="item-popup">
      <h2>${itemName}</h2>
      <p>${desc}</p>
      <button id="closeItemPopupBtn">Close</button>
    </div>
  `;

  document.body.appendChild(overlay);

  document.getElementById("closeItemPopupBtn").addEventListener("click", () => {
    overlay.remove();
  });

  overlay.addEventListener("click", e => {
    if (e.target === overlay) overlay.remove();
  });
}

/* =========================
   SANITY
========================= */
function renderSanity() {
  return `
    <div class="sanity-box">
      <div class="sanity-title">Sanity: ${sanity}%</div>
      <div class="sanity-bar-bg">
        <div class="sanity-bar-fill"
          style="width:${sanity}%;
          background:${sanity > 60 ? "#4caf50" : sanity > 30 ? "#ff9800" : "#ff4444"};">
        </div>
      </div>
    </div>
  `;
}

function changeSanity(amount) {
  sanity += amount;
  if (sanity > 100) sanity = 100;
  if (sanity < 0) sanity = 0;
}

/* =========================
   FLASH EFFECT
========================= */
function flashScreen() {
  const flash = document.createElement("div");
  flash.style.position = "fixed";
  flash.style.inset = "0";
  flash.style.background = "rgba(255,255,255,0.85)";
  flash.style.zIndex = "99999";
  flash.style.pointerEvents = "none";
  flash.style.opacity = "1";
  flash.style.transition = "opacity 0.5s ease";

  document.body.appendChild(flash);

  setTimeout(() => {
    flash.style.opacity = "0";
  }, 50);

  setTimeout(() => {
    flash.remove();
  }, 600);
}

/* =========================
   HUD
========================= */
function applyGameHUD() {
  const oldInventory = document.querySelector(".inventory-box");
  if (oldInventory) oldInventory.remove();

  const oldSanity = document.querySelector(".sanity-box");
  if (oldSanity) oldSanity.remove();

  const wrapper = document.createElement("div");
  wrapper.innerHTML = renderInventory() + renderSanity();
  document.body.appendChild(wrapper);

  attachInventoryEvents();
}

/* =========================
   GAME ACTION BUTTONS
========================= */
function getGameActionButtons() {
  return `
    <div class="game-actions">
      <button id="restartLevelBtn">Restart Level</button>
      <button id="backHomeBtn">Home</button>
    </div>
  `;
}

function attachGameActionEvents(restartFn) {
  const restartLevelBtn = document.getElementById("restartLevelBtn");
  const backHomeBtn = document.getElementById("backHomeBtn");

  if (restartLevelBtn) {
    restartLevelBtn.addEventListener("click", () => {
      playClick();
      if (restartFn) restartFn();
    });
  }

  if (backHomeBtn) {
    backHomeBtn.addEventListener("click", () => {
      playClick();
      showHomePage();
    });
  }
}

/* =========================
   LEVEL 1 INTRO
========================= */
function showIntro() {
  saveGame("level1_intro");

  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80" alt="Old House">
    <h1>Level 1 — The Abandoned House</h1>
    <p class="tagline" id="sceneText"></p>
    <button id="enterHouseBtn">Enter the House</button>
    ${getGameActionButtons()}
  `;

  typeText(
    document.getElementById("sceneText"),
    `A local family vanished from this house years ago. Tonight, you step inside to find out why no one ever came back...`,
    22
  );

  document.getElementById("enterHouseBtn").addEventListener("click", () => {
    playClick();
    showFirstRoom();
  });

  attachGameActionEvents(showIntro);
}

/* =========================
   LEVEL 1 BASEMENT / DIARY
========================= */
function showDiaryPageScene() {
  saveGame("level1_basement");

  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80" alt="Basement Door">
    <h1>The Basement Door</h1>
    <p class="tagline" id="sceneText"></p>
    <p class="warning-text">The diary page mentions a code: <strong>214</strong></p>
    <button id="openBasementBtn">Go to Basement</button>
    ${getGameActionButtons()}
  `;

  typeText(
    document.getElementById("sceneText"),
    `The diary page reveals the final clue. A basement door is hidden beneath the house, locked by a three-digit code.`,
    22
  );

  document.getElementById("openBasementBtn").addEventListener("click", () => {
    playClick();
    showBasementScene();
  });

  attachGameActionEvents(showIntro);
  setTimeout(applyGameHUD, 50);
}

/* =========================
   BASEMENT
========================= */
function showBasementScene() {
  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80" alt="Basement">
    <h1>The Basement</h1>
    <p class="tagline" id="sceneText"></p>

    <p class="muted-text">A heavy metal locker blocks your way. It needs a 3-digit code.</p>

    <input id="codeInput" type="text" maxlength="3" placeholder="Enter code">
    <div style="margin-top:16px;">
      <button id="unlockBtn">Unlock</button>
    </div>

    <p id="codeMsg" class="danger-text" style="margin-top:14px;"></p>
    ${getGameActionButtons()}
  `;

  typeText(
    document.getElementById("sceneText"),
    `The basement air is damp and rotten. You can hear something breathing in the dark.`,
    22
  );

  document.getElementById("unlockBtn").addEventListener("click", () => {
    playClick();

    const code = document.getElementById("codeInput").value.trim();
    const codeMsg = document.getElementById("codeMsg");

    if (code === "214") {
      addItem("Old Photograph");
      showMirrorTruthScene();
    } else {
      codeMsg.textContent = "Wrong code.";
      changeSanity(-10);
      applyGameHUD();
    }
  });

  attachGameActionEvents(showIntro);
  setTimeout(applyGameHUD, 50);
}

/* =========================
   LEVEL 1 ENDING
========================= */
function showMirrorTruthScene() {
  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=80" alt="Mirror Truth">
    <h1>The Truth</h1>
    <p class="tagline" id="sceneText"></p>
    <p class="success-text">You found the Old Photograph.</p>
    <button id="finishLevel1Btn">Finish Level 1</button>
    ${getGameActionButtons()}
  `;

  let endingText = `Inside the locker you find an old photograph of the missing family. Their faces are scratched out... except one. Yours.`;

  if (sanity <= 30) {
    endingText += ` The mirror on the basement wall begins to whisper your name. You are no longer sure you ever left the house.`;
  } else {
    endingText += ` The final clue reveals the family was trying to trap something in the basement. You escape the house before it reaches you.`;
  }

  typeText(document.getElementById("sceneText"), endingText, 22);

  document.getElementById("finishLevel1Btn").addEventListener("click", () => {
    playClick();
    showHomePage();
  });

  attachGameActionEvents(showIntro);
  setTimeout(applyGameHUD, 50);
}

/* =========================
   HOME PAGE
========================= */
function showHomePage() {
  resetGameState();

  const oldPopup = document.querySelector(".item-popup-overlay");
  if (oldPopup) oldPopup.remove();

  const oldInventory = document.querySelector(".inventory-box");
  if (oldInventory) oldInventory.remove();

  const oldSanity = document.querySelector(".sanity-box");
  if (oldSanity) oldSanity.remove();

  startScreen.innerHTML = `
    <h1>MysteryVerse</h1>
    <p class="tagline" id="mainText">Choose your investigation...</p>

    <div class="level-grid">
      <div class="level-card">
        <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80" alt="Level 1">
        <h2>Level 1</h2>
        <p>The Abandoned House</p>
        <button id="startBtn">Play Level 1</button>
      </div>

      <div class="level-card">
        <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80" alt="Level 2">
        <h2>Level 2</h2>
        <p>The Forgotten Hospital</p>
        <button id="level2Btn">Play Level 2</button>
      </div>

      <div class="level-card">
        <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80" alt="Level 3">
        <h2>Level 3</h2>
        <p>The Cursed Forest</p>
        <button id="level3Btn">Play Level 3</button>
      </div>
    </div>

    <div class="home-actions">
      <button id="continueBtn">Continue</button>
      <button id="resetSaveBtn">Reset Save</button>
    </div>
  `;

  document.getElementById("startBtn").addEventListener("click", () => {
    playClick();
    startMusic();
    resetGameState();
    showIntro();
  });

  document.getElementById("level2Btn").addEventListener("click", () => {
    playClick();
    startMusic();
    resetGameState();
    showLevel2Intro();
  });

  document.getElementById("level3Btn").addEventListener("click", () => {
    playClick();
    startMusic();
    resetGameState();
    showLevel3Intro();
  });

  document.getElementById("continueBtn").addEventListener("click", () => {
    playClick();
    startMusic();
    continueSavedGame();
  });

  document.getElementById("resetSaveBtn").addEventListener("click", () => {
    playClick();
    localStorage.removeItem("mysteryverse_save");
    alert("Saved progress deleted.");
  });
}