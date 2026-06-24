function showLevel2Intro() {
  saveGame("level2_intro");

  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80" alt="Abandoned Hospital">
    <h1>Level 2 — The Forgotten Hospital</h1>
    <p class="tagline" id="sceneText"></p>
    <button id="enterLevel2Btn">Enter the Hospital</button>
    ${getGameActionButtons()}
  `;

  typeText(document.getElementById("sceneText"), `A deserted hospital stands outside town. The police sealed it years ago after patients and staff vanished without explanation. Tonight, the doors are open...`, 22);

  document.getElementById("enterLevel2Btn").addEventListener("click", () => {
    playClick();
    showLevel2Room1();
  });

  attachGameActionEvents(showLevel2Intro);
}

function showLevel2Room1() {
  saveGame("level2_room1");

  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1400&q=80" alt="Hospital Hallway">
    <h1>Level 2 — Hospital Hallway</h1>
    <p class="tagline" id="sceneText"></p>

    <div style="margin-top:20px;">
      <button id="inspectWheelchairBtn">Inspect Wheelchair</button>
      <button id="inspectReceptionBtn">Inspect Reception Desk</button>
      <button id="inspectWardDoorBtn">Inspect Ward Door</button>
    </div>

    ${getGameActionButtons()}
  `;

  typeText(document.getElementById("sceneText"), `The hospital corridor smells of antiseptic and rot. Somewhere in the darkness, metal wheels scrape slowly across the floor.`, 22);

  attachLevel2Room1Events();
  attachGameActionEvents(showLevel2Intro);
  setTimeout(applyGameHUD, 50);
}

function attachLevel2Room1Events() {
  const inspectWheelchairBtn = document.getElementById("inspectWheelchairBtn");
  const inspectReceptionBtn = document.getElementById("inspectReceptionBtn");
  const inspectWardDoorBtn = document.getElementById("inspectWardDoorBtn");

  if (!inspectWheelchairBtn || !inspectReceptionBtn || !inspectWardDoorBtn) return;

  inspectWheelchairBtn.addEventListener("click", () => {
    playClick();
    flashScreen();
    changeSanity(-10);

    startScreen.innerHTML = `
      <img class="scene-img" src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1400&q=80" alt="Wheelchair">
      <h1>The Wheelchair</h1>
      <p class="tagline" id="sceneText"></p>
      <p class="danger-text">The wheelchair begins rolling on its own, stopping right in front of you.</p>
      <button id="backLevel2Room1Btn">Back to Hallway</button>
      ${getGameActionButtons()}
    `;

    typeText(document.getElementById("sceneText"), `No one is sitting in it. But the seat is still warm.`, 22);

    document.getElementById("backLevel2Room1Btn").addEventListener("click", () => {
      playClick();
      showLevel2Room1();
    });

    attachGameActionEvents(showLevel2Intro);
    setTimeout(applyGameHUD, 50);
  });

  inspectWardDoorBtn.addEventListener("click", () => {
    playClick();

    startScreen.innerHTML = `
      <img class="scene-img" src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1400&q=80" alt="Ward Door">
      <h1>The Ward Door</h1>
      <p class="tagline" id="sceneText"></p>
      <p class="muted-text">The metal door is chained shut. Scratched into it are the words: <strong>"HE IS STILL ALIVE"</strong></p>
      <button id="backLevel2Room1Btn">Back to Hallway</button>
      ${getGameActionButtons()}
    `;

    typeText(document.getElementById("sceneText"), `Something on the other side knocks once... then goes silent.`, 22);

    document.getElementById("backLevel2Room1Btn").addEventListener("click", () => {
      playClick();
      showLevel2Room1();
    });

    attachGameActionEvents(showLevel2Intro);
    setTimeout(applyGameHUD, 50);
  });

  inspectReceptionBtn.addEventListener("click", () => {
    playClick();

    startScreen.innerHTML = `
      <img class="scene-img" src="https://images.unsplash.com/photo-1486825586573-7131f7991bdd?auto=format&fit=crop&w=1400&q=80" alt="Reception Desk">
      <h1>The Reception Desk</h1>
      <p class="tagline" id="sceneText"></p>
      <p class="warning-text">Beneath a pile of patient files, you find a hospital keycard labelled <strong>Ward 03</strong>.</p>
      <button id="takeKeycardBtn">Take Keycard</button>
      ${getGameActionButtons()}
    `;

    typeText(document.getElementById("sceneText"), `Most of the files are blank. One page only says: "Do not let him wake up."`, 22);

    document.getElementById("takeKeycardBtn").addEventListener("click", () => {
      playClick();
      addItem("Hospital Keycard");
      showLevel2KeycardScene();
    });

    attachGameActionEvents(showLevel2Intro);
    setTimeout(applyGameHUD, 50);
  });
}

function showLevel2KeycardScene() {
  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1486825586573-7131f7991bdd?auto=format&fit=crop&w=1400&q=80" alt="Keycard">
    <h1>Level 2 - Room 1 Complete</h1>
    <p class="tagline" id="sceneText"></p>
    <p class="success-text">You picked up the Hospital Keycard.</p>
    <p class="warning-text">A security door unlocks deeper in the hospital...</p>
    ${getGameActionButtons()}
  `;

  typeText(document.getElementById("sceneText"), `As soon as you take the keycard, an old electronic lock clicks open somewhere down the corridor.`, 22);

  attachGameActionEvents(showLevel2Intro);
  setTimeout(applyGameHUD, 50);

  setTimeout(() => {
    showLevel2Room2();
  }, 2500);
}

function showLevel2Room2() {
  saveGame("level2_room2");

  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=80" alt="Operating Room">
    <h1>Level 2 — Operating Room</h1>
    <p class="tagline" id="sceneText"></p>

    <div style="margin-top:20px;">
      <button id="inspectBedBtn">Inspect Patient Bed</button>
      <button id="inspectCabinetBtn">Inspect Medicine Cabinet</button>
      <button id="inspectMonitorBtn">Inspect Heart Monitor</button>
    </div>

    ${getGameActionButtons()}
  `;

  typeText(document.getElementById("sceneText"), `The operating room is still powered somehow. A heart monitor in the corner gives a weak, irregular beep.`, 22);

  attachLevel2Room2Events();
  attachGameActionEvents(showLevel2Intro);
  setTimeout(applyGameHUD, 50);
}

function attachLevel2Room2Events() {
  const inspectBedBtn = document.getElementById("inspectBedBtn");
  const inspectCabinetBtn = document.getElementById("inspectCabinetBtn");
  const inspectMonitorBtn = document.getElementById("inspectMonitorBtn");

  if (!inspectBedBtn || !inspectCabinetBtn || !inspectMonitorBtn) return;

  inspectBedBtn.addEventListener("click", () => {
    playClick();
    flashScreen();
    changeSanity(-10);

    startScreen.innerHTML = `
      <img class="scene-img" src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=80" alt="Patient Bed">
      <h1>The Patient Bed</h1>
      <p class="tagline" id="sceneText"></p>
      <p class="danger-text">The bed restraints are still buckled... but the patient is gone.</p>
      <button id="backLevel2Room2Btn">Back to Operating Room</button>
      ${getGameActionButtons()}
    `;

    typeText(document.getElementById("sceneText"), `Fresh fingernail marks are carved into the metal frame.`, 22);

    document.getElementById("backLevel2Room2Btn").addEventListener("click", () => {
      playClick();
      showLevel2Room2();
    });

    attachGameActionEvents(showLevel2Intro);
    setTimeout(applyGameHUD, 50);
  });

  inspectMonitorBtn.addEventListener("click", () => {
    playClick();

    startScreen.innerHTML = `
      <img class="scene-img" src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=80" alt="Heart Monitor">
      <h1>The Heart Monitor</h1>
      <p class="tagline" id="sceneText"></p>
      <p class="muted-text">The screen flashes a repeating number: <strong>307</strong></p>
      <button id="backLevel2Room2Btn">Back to Operating Room</button>
      ${getGameActionButtons()}
    `;

    typeText(document.getElementById("sceneText"), `Whatever is connected to this machine may not be fully dead.`, 22);

    document.getElementById("backLevel2Room2Btn").addEventListener("click", () => {
      playClick();
      showLevel2Room2();
    });

    attachGameActionEvents(showLevel2Intro);
    setTimeout(applyGameHUD, 50);
  });

  inspectCabinetBtn.addEventListener("click", () => {
    playClick();
    addItem("Patient File");
    showLevel2EndingScene();
  });
}

function showLevel2EndingScene() {
  startScreen.innerHTML = `
    <img class="scene-img" src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1400&q=80" alt="Hospital Ending">
    <h1>Level 2 Complete</h1>
    <p class="tagline" id="sceneText"></p>
    <p class="success-text">You found the Patient File.</p>
    <p class="warning-text">The truth about Ward 03 is inside...</p>
    <button id="finishLevel2Btn">Finish Level 2</button>
    ${getGameActionButtons()}
  `;

  typeText(document.getElementById("sceneText"), `The patient file reveals the hospital’s secret: the doctors were trying to keep one patient alive long after death. You hear footsteps behind you... but this time, you run.`, 22);

  document.getElementById("finishLevel2Btn").addEventListener("click", () => {
    playClick();
    showHomePage();
  });

  attachGameActionEvents(showLevel2Intro);
  setTimeout(applyGameHUD, 50);
}