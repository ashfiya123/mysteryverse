function showFirstRoom() {
  saveGame("level1_room1");

  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80" alt="Inside House">
    <h1>Inside the House</h1>
    <p class="tagline" id="sceneText"></p>

    <div style="margin-top:20px;">
      <button id="inspectTableBtn">Inspect Table</button>
      <button id="inspectWindowBtn">Inspect Window</button>
      <button id="inspectCupboardBtn">Inspect Cupboard</button>
    </div>

    ${getGameActionButtons()}
  `;

  typeText(
    document.getElementById("sceneText"),
    `The door shuts behind you. The room is cold and silent. You can inspect different parts of the room.`,
    22
  );

  attachFirstRoomEvents();
  attachGameActionEvents(showIntro);
  setTimeout(applyGameHUD, 50);
}

function attachFirstRoomEvents() {
  const inspectTableBtn = document.getElementById("inspectTableBtn");
  const inspectWindowBtn = document.getElementById("inspectWindowBtn");
  const inspectCupboardBtn = document.getElementById("inspectCupboardBtn");

  if (!inspectTableBtn || !inspectWindowBtn || !inspectCupboardBtn) return;

  inspectWindowBtn.addEventListener("click", () => {
    playClick();
    flashScreen();
    changeSanity(-10);

    startScreen.innerHTML = `
      <img class="scene-img" src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80" alt="Window">
      <h1>The Window</h1>
      <p class="tagline" id="sceneText"></p>
      <p class="danger-text">You wipe the dust from the window... and for a split second, a face is staring back at you from outside.</p>
      <button id="backRoomBtn">Back to Room</button>
      ${getGameActionButtons()}
    `;

    typeText(document.getElementById("sceneText"), `When you look again, the face is gone. Only darkness remains outside.`, 22);

    document.getElementById("backRoomBtn").addEventListener("click", () => {
      playClick();
      showFirstRoom();
    });

    attachGameActionEvents(showIntro);
    setTimeout(applyGameHUD, 50);
  });

  inspectCupboardBtn.addEventListener("click", () => {
    playClick();

    startScreen.innerHTML = `
      <img class="scene-img" src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80" alt="Cupboard">
      <h1>The Cupboard</h1>
      <p class="tagline" id="sceneText"></p>
      <p class="muted-text">Inside the cupboard you find broken plates, cobwebs... and a child’s shoe.</p>
      <button id="backRoomBtn">Back to Room</button>
      ${getGameActionButtons()}
    `;

    typeText(document.getElementById("sceneText"), `There is no key here. But something about the tiny shoe makes you deeply uncomfortable.`, 22);

    document.getElementById("backRoomBtn").addEventListener("click", () => {
      playClick();
      showFirstRoom();
    });

    attachGameActionEvents(showIntro);
    setTimeout(applyGameHUD, 50);
  });

  inspectTableBtn.addEventListener("click", () => {
    playClick();

    startScreen.innerHTML = `
      <img class="scene-img" src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80" alt="Old Table">
      <h1>The First Clue</h1>
      <p class="tagline" id="sceneText"></p>
      <p class="warning-text">"The key is where the clock stops at 12."</p>
      <button id="lookClockBtn">Look at the Clock</button>
      ${getGameActionButtons()}
    `;

    typeText(document.getElementById("sceneText"), `You search the dusty table and find a torn note hidden underneath.`, 22);

    document.getElementById("lookClockBtn").addEventListener("click", () => {
      playClick();
      addItem("Rusty Key");
      showRustyKeyScene();
    });

    attachGameActionEvents(showIntro);
    setTimeout(applyGameHUD, 50);
  });
}

function showRustyKeyScene() {
  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1501139083538-0139583c060f?auto=format&fit=crop&w=1400&q=80" alt="Old Clock">
    <h1>Room 1 Complete</h1>
    <p class="tagline" id="sceneText"></p>
    <p class="success-text">You picked up the Rusty Key.</p>
    <p class="warning-text">A hidden door unlocks deeper inside the house...</p>
    ${getGameActionButtons()}
  `;

  typeText(document.getElementById("sceneText"), `Behind the old clock, you discover a small rusty key taped to the wall. As soon as you take it, you hear a locked door open somewhere nearby...`, 22);

  attachGameActionEvents(showIntro);
  setTimeout(applyGameHUD, 50);

  setTimeout(() => {
    showSecretRoom();
  }, 2500);
}