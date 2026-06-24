function showSecretRoom() {
  saveGame("level1_room2");

  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=80" alt="Secret Room">
    <h1>Room 2 — The Secret Room</h1>
    <p class="tagline" id="sceneText"></p>

    <div style="margin-top:20px;">
      <button id="inspectMirrorBtn">Inspect Mirror</button>
      <button id="inspectDeskBtn">Inspect Desk</button>
      <button id="inspectPaintingBtn">Inspect Painting</button>
    </div>

    ${getGameActionButtons()}
  `;

  typeText(document.getElementById("sceneText"), `The hidden room smells of dust and old paper. Something here was meant to stay buried.`, 22);

  attachRoom2Events();
  attachGameActionEvents(showIntro);
  setTimeout(applyGameHUD, 50);
}

function attachRoom2Events() {
  const inspectMirrorBtn = document.getElementById("inspectMirrorBtn");
  const inspectDeskBtn = document.getElementById("inspectDeskBtn");
  const inspectPaintingBtn = document.getElementById("inspectPaintingBtn");

  if (!inspectMirrorBtn || !inspectDeskBtn || !inspectPaintingBtn) return;

  inspectMirrorBtn.addEventListener("click", () => {
    playClick();
    flashScreen();
    changeSanity(-10);

    startScreen.innerHTML = `
      <img class="scene-img" src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=80" alt="Mirror">
      <h1>The Mirror</h1>
      <p class="tagline" id="sceneText"></p>
      <p class="danger-text">Your reflection does not move for a second. Then it smiles before you do.</p>
      <button id="backRoom2Btn">Back to Room 2</button>
      ${getGameActionButtons()}
    `;

    typeText(document.getElementById("sceneText"), `The mirror feels wrong. The air around it is colder than the rest of the room.`, 22);

    document.getElementById("backRoom2Btn").addEventListener("click", () => {
      playClick();
      showSecretRoom();
    });

    attachGameActionEvents(showIntro);
    setTimeout(applyGameHUD, 50);
  });

  inspectPaintingBtn.addEventListener("click", () => {
    playClick();

    startScreen.innerHTML = `
      <img class="scene-img" src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80" alt="Painting">
      <h1>The Painting</h1>
      <p class="tagline" id="sceneText"></p>
      <p class="muted-text">The portrait's eyes seem scratched out. On the frame, someone carved the number <strong>214</strong>.</p>
      <button id="backRoom2Btn">Back to Room 2</button>
      ${getGameActionButtons()}
    `;

    typeText(document.getElementById("sceneText"), `You lean closer and notice a number scratched into the wooden frame.`, 22);

    document.getElementById("backRoom2Btn").addEventListener("click", () => {
      playClick();
      showSecretRoom();
    });

    attachGameActionEvents(showIntro);
    setTimeout(applyGameHUD, 50);
  });

  inspectDeskBtn.addEventListener("click", () => {
    playClick();
    addItem("Diary Page");
    showDiaryPickupScene();
  });
}

function showDiaryPickupScene() {
  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1455885666463-9b2f9f0d7c66?auto=format&fit=crop&w=1400&q=80" alt="Old Desk">
    <h1>Room 2 Complete</h1>
    <p class="tagline" id="sceneText"></p>
    <p class="success-text">You found the Diary Page.</p>
    <p class="warning-text">The clue points to the basement door...</p>
    ${getGameActionButtons()}
  `;

  typeText(document.getElementById("sceneText"), `Inside the desk drawer, you find a torn diary page. It mentions the basement and a warning: do not trust the mirror...`, 22);

  attachGameActionEvents(showIntro);
  setTimeout(applyGameHUD, 50);

  setTimeout(() => {
    showDiaryPageScene();
  }, 2500);
}