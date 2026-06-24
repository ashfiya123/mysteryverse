function showLevel3Intro() {
  saveGame("level3_intro");

  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80" alt="Forest">
    <h1>Level 3 — The Cursed Forest</h1>
    <p class="tagline" id="sceneText"></p>
    <button id="enterLevel3Btn">Enter the Forest</button>
    ${getGameActionButtons()}
  `;

  typeText(document.getElementById("sceneText"), `A forest on the edge of town was abandoned after villagers disappeared during a midnight ritual. Locals say the trees still whisper their names.`, 22);

  document.getElementById("enterLevel3Btn").addEventListener("click", () => {
    playClick();
    showLevel3Room1();
  });

  attachGameActionEvents(showLevel3Intro);
}

function showLevel3Room1() {
  saveGame("level3_room1");

  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=80" alt="Forest Path">
    <h1>Level 3 — Forest Path</h1>
    <p class="tagline" id="sceneText"></p>

    <div style="margin-top:20px;">
      <button id="inspectTreeBtn">Inspect Tree Mark</button>
      <button id="inspectLanternBtn">Inspect Lantern</button>
      <button id="inspectWellBtn">Inspect Old Well</button>
    </div>

    ${getGameActionButtons()}
  `;

  typeText(document.getElementById("sceneText"), `Fog curls around your feet as the forest path narrows. Something keeps moving between the trees just out of sight.`, 22);

  attachLevel3Room1Events();
  attachGameActionEvents(showLevel3Intro);
  setTimeout(applyGameHUD, 50);
}

function attachLevel3Room1Events() {
  const inspectTreeBtn = document.getElementById("inspectTreeBtn");
  const inspectLanternBtn = document.getElementById("inspectLanternBtn");
  const inspectWellBtn = document.getElementById("inspectWellBtn");

  if (!inspectTreeBtn || !inspectLanternBtn || !inspectWellBtn) return;

  inspectTreeBtn.addEventListener("click", () => {
    playClick();
    flashScreen();
    changeSanity(-10);

    startScreen.innerHTML = `
      <img class="scene-img" src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=80" alt="Tree Mark">
      <h1>The Tree Mark</h1>
      <p class="tagline" id="sceneText"></p>
      <p class="danger-text">A symbol carved into the bark begins to ooze dark liquid like fresh blood.</p>
      <button id="backLevel3Room1Btn">Back to Forest Path</button>
      ${getGameActionButtons()}
    `;

    typeText(document.getElementById("sceneText"), `You have seen this symbol before... but not in this life.`, 22);

    document.getElementById("backLevel3Room1Btn").addEventListener("click", () => {
      playClick();
      showLevel3Room1();
    });

    attachGameActionEvents(showLevel3Intro);
    setTimeout(applyGameHUD, 50);
  });

  inspectWellBtn.addEventListener("click", () => {
    playClick();

    startScreen.innerHTML = `
      <img class="scene-img" src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80" alt="Old Well">
      <h1>The Old Well</h1>
      <p class="tagline" id="sceneText"></p>
      <p class="muted-text">Inside the well, you hear a woman softly whispering your name from far below.</p>
      <button id="backLevel3Room1Btn">Back to Forest Path</button>
      ${getGameActionButtons()}
    `;

    typeText(document.getElementById("sceneText"), `When you lean closer, the whisper turns into crying.`, 22);

    document.getElementById("backLevel3Room1Btn").addEventListener("click", () => {
      playClick();
      showLevel3Room1();
    });

    attachGameActionEvents(showLevel3Intro);
    setTimeout(applyGameHUD, 50);
  });

  inspectLanternBtn.addEventListener("click", () => {
    playClick();
    addItem("Forest Lantern");
    showLevel3LanternScene();
  });
}

function showLevel3LanternScene() {
  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=80" alt="Lantern">
    <h1>Level 3 - Room 1 Complete</h1>
    <p class="tagline" id="sceneText"></p>
    <p class="success-text">You picked up the Forest Lantern.</p>
    <p class="warning-text">A faint trail appears deeper in the woods...</p>
    ${getGameActionButtons()}
  `;

  typeText(document.getElementById("sceneText"), `As you lift the lantern, blue fire flickers to life inside it. A hidden trail glows ahead.`, 22);

  attachGameActionEvents(showLevel3Intro);
  setTimeout(applyGameHUD, 50);

  setTimeout(() => {
    showLevel3Room2();
  }, 2500);
}

function showLevel3Room2() {
  saveGame("level3_room2");

  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80" alt="Forest Cabin">
    <h1>Level 3 — Forest Cabin</h1>
    <p class="tagline" id="sceneText"></p>

    <div style="margin-top:20px;">
      <button id="inspectRitualCircleBtn">Inspect Ritual Circle</button>
      <button id="inspectCabinDeskBtn">Inspect Cabin Desk</button>
      <button id="inspectWindowShadowBtn">Inspect Window Shadow</button>
    </div>

    ${getGameActionButtons()}
  `;

  typeText(document.getElementById("sceneText"), `At the center of the forest stands a rotten wooden cabin. Symbols cover the floorboards in dried black paint.`, 22);

  attachLevel3Room2Events();
  attachGameActionEvents(showLevel3Intro);
  setTimeout(applyGameHUD, 50);
}

function attachLevel3Room2Events() {
  const inspectRitualCircleBtn = document.getElementById("inspectRitualCircleBtn");
  const inspectCabinDeskBtn = document.getElementById("inspectCabinDeskBtn");
  const inspectWindowShadowBtn = document.getElementById("inspectWindowShadowBtn");

  if (!inspectRitualCircleBtn || !inspectCabinDeskBtn || !inspectWindowShadowBtn) return;

  inspectRitualCircleBtn.addEventListener("click", () => {
    playClick();
    flashScreen();
    changeSanity(-10);

    startScreen.innerHTML = `
      <img class="scene-img" src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80" alt="Ritual Circle">
      <h1>The Ritual Circle</h1>
      <p class="tagline" id="sceneText"></p>
      <p class="danger-text">Ashes in the circle begin swirling even though there is no wind.</p>
      <button id="backLevel3Room2Btn">Back to Cabin</button>
      ${getGameActionButtons()}
    `;

    typeText(document.getElementById("sceneText"), `For one second, you see silhouettes standing around you, chanting in a language you do not know.`, 22);

    document.getElementById("backLevel3Room2Btn").addEventListener("click", () => {
      playClick();
      showLevel3Room2();
    });

    attachGameActionEvents(showLevel3Intro);
    setTimeout(applyGameHUD, 50);
  });

  inspectWindowShadowBtn.addEventListener("click", () => {
    playClick();

    startScreen.innerHTML = `
      <img class="scene-img" src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80" alt="Window Shadow">
      <h1>The Window Shadow</h1>
      <p class="tagline" id="sceneText"></p>
      <p class="muted-text">A tall figure is standing outside the cabin window... but when you blink, it is closer.</p>
      <button id="backLevel3Room2Btn">Back to Cabin</button>
      ${getGameActionButtons()}
    `;

    typeText(document.getElementById("sceneText"), `It has no face. Only antlers.`, 22);

    document.getElementById("backLevel3Room2Btn").addEventListener("click", () => {
      playClick();
      showLevel3Room2();
    });

    attachGameActionEvents(showLevel3Intro);
    setTimeout(applyGameHUD, 50);
  });

  inspectCabinDeskBtn.addEventListener("click", () => {
    playClick();
    addItem("Ritual Note");
    showLevel3EndingScene();
  });
}

function showLevel3EndingScene() {
  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80" alt="Forest Ending">
    <h1>Level 3 Complete</h1>
    <p class="tagline" id="sceneText"></p>
    <p class="success-text">You found the Ritual Note.</p>
    <p class="warning-text">The forest remembers every name spoken inside it.</p>
    <button id="finishLevel3Btn">Finish Level 3</button>
    ${getGameActionButtons()}
  `;

  let endingText = `The ritual note reveals the truth: the villagers were not trying to summon something into the forest. They were trying to stop something from leaving it.`;

  if (sanity <= 30) {
    endingText += ` As you run, the trees begin whispering your name back to you from every direction. By morning, the path out is gone.`;
  } else {
    endingText += ` You flee before the thing outside the cabin reaches the door, carrying the note as proof that the forest is still hungry.`;
  }

  typeText(document.getElementById("sceneText"), endingText, 22);

  document.getElementById("finishLevel3Btn").addEventListener("click", () => {
    playClick();
    showHomePage();
  });

  attachGameActionEvents(showLevel3Intro);
  setTimeout(applyGameHUD, 50);
}