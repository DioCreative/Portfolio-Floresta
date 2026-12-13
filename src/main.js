import './style.css';
import * as THREE from 'three';
import { createForest } from './forest.js';
import { createBirdGuide } from './bird.js';
import { createBirdhouses } from './birdhouses.js';
import { createTrailBoard } from './trailBoard.js';

// Variáveis globais =====================================================================
const skyColor = 0xCFE8E8;
const groundColor = 0x2d4230;
const dirLightColor = 0xfff1d6;
// =======================================================================================

// 1. Cena da Floresta
const scene = new THREE.Scene();
scene.background = new THREE.Color(skyColor);
scene.fog = new THREE.FogExp2(skyColor, 0.032);

// 2. Câmara
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};
const camera = new THREE.PerspectiveCamera(60, sizes.width / sizes.height, 0.1, 120);

// 3. Renderer
const canvas = document.querySelector('#webgl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

// 4. Iluminação da Floresta
const hemiLight = new THREE.HemisphereLight(skyColor, groundColor, 0.9);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(dirLightColor, 1.5);
dirLight.position.set(20, 35, 15);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(2048, 2048);
dirLight.shadow.camera.left = -45;
dirLight.shadow.camera.right = 45;
dirLight.shadow.camera.top = 45;
dirLight.shadow.camera.bottom = -45;
dirLight.shadow.camera.far = 120;
scene.add(dirLight);

// Construir Floresta, Pássaro e Casinhas
const { path, obstacles } = createForest(scene);
const trailBoard = createTrailBoard(scene, path);
const birdGuide = createBirdGuide(scene, path, obstacles, trailBoard.guidePerchWorldPos);
const birdhouseSystem = createBirdhouses(scene, path);

let hoveredBoardItem = null;

// Elementos de UI e Estado da Aplicação
const hintEl = document.querySelector('#hint');
const fadeOverlay = document.querySelector('#fade-overlay');
const wallNav = document.querySelector('#wall-nav');
const turnLeftBtn = document.querySelector('#turn-left-btn');
const turnRightBtn = document.querySelector('#turn-right-btn');
const projectCard = document.querySelector('#project-card');
const closeCardBtn = document.querySelector('#close-card');
const paintUI = document.querySelector('#paint-ui');
const paintDoneBtn = document.querySelector('#paint-done-btn');

// Estados: 'FOREST' | 'ENTERING_HOUSE' | 'INSIDE_HOUSE'
let appMode = 'FOREST';
let activeHouseId = null;
let currentRoomView = 'CENTER'; // 'LEFT' | 'CENTER' | 'RIGHT'

// Variáveis da navegação na floresta
let targetProgress = 0;
let currentProgress = 0;
const cameraHeight = 2.0;

// Variáveis da transição de entrada na casinha
let transitionTime = 0;
const transitionDuration = 1.05;
const transStartPos = new THREE.Vector3();
const transEndPos = new THREE.Vector3();
const transStartLook = new THREE.Vector3();
const transEndLook = new THREE.Vector3();
let swappedScene = false;

// Variáveis da câmara dentro da casinha
const interiorCamTarget = new THREE.Vector3();
const interiorLookTarget = new THREE.Vector3();
const interiorLookCurrent = new THREE.Vector3();

// Raycaster e Rato
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2(0, 0);
let hoveredHouse = null;
let hoveredProjectMesh = null;
let hoveredDoor = false;
let hoveredMonitor = false;
let hoveredMixerBody = false;
let hoveredControl = null;
let hoveredFader = null;
let activeFader = null;
let didDragFader = false;
let isMonitorZoomed = false;
let isMixerZoomed = false;
let hoveredPaintCanvas = false;
let isPainting = false;

const planeHitPoint = new THREE.Vector3();

// Scroll (para cima = andar para a frente)
window.addEventListener('wheel', (e) => {
  if (appMode !== 'FOREST' || trailBoard.isModalOpen()) return;
  targetProgress -= e.deltaY * 0.00025;
  targetProgress = THREE.MathUtils.clamp(targetProgress, 0, 0.97);
}, { passive: true });

// Teclado (W/S na floresta, Setas Esquerda/Direita e ESC dentro da casinha)
window.addEventListener('keydown', (e) => {
  if (appMode === 'FOREST') {
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
      targetProgress = THREE.MathUtils.clamp(targetProgress + 0.03, 0, 0.97);
    } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
      targetProgress = THREE.MathUtils.clamp(targetProgress - 0.03, 0, 0.97);
    }
    if (trailBoard.isModalOpen()) {
      if (e.key === 'Escape') trailBoard.closeModal();
      return;
    }
  } else if (appMode === 'INSIDE_HOUSE') {
    if (isPainting) {
      if (e.key === 'Escape') closePaintMode();
      return;
    }
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      turnRoom('LEFT');
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      turnRoom('RIGHT');
    } else if (e.key === 'Escape') {
      exitHouse();
    }
  }
});

// Iniciar arrasto de Fader na mesa de mistura
window.addEventListener('pointerdown', (e) => {
  if (e.target !== canvas || appMode !== 'INSIDE_HOUSE') return;
  if (hoveredFader) {
    activeFader = hoveredFader;
    didDragFader = true;
    const interior = birdhouseSystem.interiors[activeHouseId];
    raycaster.setFromCamera(pointer, camera);
    const plane = interior.getMixerSurfacePlane();
    if (raycaster.ray.intersectPlane(plane, planeHitPoint)) {
      hintEl.textContent = interior.onFaderDrag(activeFader, planeHitPoint);
    }
  }
});

// Movimento do rato (Hover, Parallax e Arrastar Fader)
window.addEventListener('pointermove', (e) => {
  pointer.x = (e.clientX / sizes.width) * 2 - 1;
  pointer.y = -(e.clientY / sizes.height) * 2 + 1;

  if (appMode === 'INSIDE_HOUSE' && activeFader) {
    const interior = birdhouseSystem.interiors[activeHouseId];
    raycaster.setFromCamera(pointer, camera);
    const plane = interior.getMixerSurfacePlane();
    if (raycaster.ray.intersectPlane(plane, planeHitPoint)) {
      hintEl.textContent = interior.onFaderDrag(activeFader, planeHitPoint);
    }
  }
});

window.addEventListener('pointerup', () => {
  if (activeFader) {
    activeFader = null;
    const interior = birdhouseSystem.interiors[activeHouseId];
    if (interior && !isMixerZoomed) {
      hintEl.textContent = interior.views[currentRoomView].hint;
    }
    setTimeout(() => {
      didDragFader = false;
    }, 50);
  }
});

// Cliques no Canvas
window.addEventListener('click', (e) => {
  if (e.target !== canvas || didDragFader) return;

  if (appMode === 'FOREST') {
    if (trailBoard.isModalOpen()) return;
    if (hoveredHouse) {
      if (hoveredHouse.ready) {
        enterHouse(hoveredHouse);
      } else {
        hintEl.textContent = `${hoveredHouse.name} — em breve!`;
      }
    } else if (hoveredBoardItem) {
      trailBoard.handleClick(hoveredBoardItem);
    }
  } else if (appMode === 'INSIDE_HOUSE') {
    if (isPainting) return;
    const interior = birdhouseSystem.interiors[activeHouseId];

    if (hoveredDoor) {
      exitHouse();
    } else if (hoveredPaintCanvas && interior.paintFocus) {
      openPaintMode(interior);
    } else if (hoveredControl) {
      const ctrlId = hoveredControl.userData.control.controlId;
      const statusMsg = interior.onControlClick(ctrlId);
      if (statusMsg) hintEl.textContent = statusMsg;
    } else if (hoveredMonitor) {
      isMonitorZoomed = !isMonitorZoomed;
      if (isMonitorZoomed) {
        interiorCamTarget.copy(interior.monitorFocus.camPos);
        interiorLookTarget.copy(interior.monitorFocus.lookAt);
        hintEl.textContent = 'Clica no ecrã novamente (ou usa Porta ▶) para afastar';
      } else {
        interiorCamTarget.copy(interior.views.LEFT.camPos);
        interiorLookTarget.copy(interior.views.LEFT.lookAt);
        hintEl.textContent = interior.views.LEFT.hint;
      }
    } else if (hoveredMixerBody && interior.mixerFocus) {
      isMixerZoomed = !isMixerZoomed;
      projectCard.classList.add('hidden');
      if (isMixerZoomed) {
        interiorCamTarget.copy(interior.mixerFocus.camPos);
        interiorLookTarget.copy(interior.mixerFocus.lookAt);
        hintEl.textContent = 'Arrasta os faders (Piano, Viola, Bateria, Coros) ou clica na mesa para afastar';
      } else {
        interiorCamTarget.copy(interior.views.RIGHT.camPos);
        interiorLookTarget.copy(interior.views.RIGHT.lookAt);
        hintEl.textContent = interior.views.RIGHT.hint;
      }
    } else if (hoveredProjectMesh) {
      isMixerZoomed = false;
      openProjectCard(hoveredProjectMesh.userData.project, hoveredProjectMesh.userData);
    }
  }
});

function openPaintMode(interior) {
  isPainting = true;
  isMonitorZoomed = false;
  interiorCamTarget.copy(interior.paintFocus.camPos);
  interiorLookTarget.copy(interior.paintFocus.lookAt);
  wallNav.classList.add('hidden');
  paintUI.classList.remove('hidden');
  document.body.style.cursor = 'default';
  hintEl.textContent = 'Pinta à vontade no quadro e clica em "Guardar na Parede"';
}

function closePaintMode() {
  if (!isPainting) return;
  isPainting = false;
  paintUI.classList.add('hidden');
  wallNav.classList.remove('hidden');
  const interior = birdhouseSystem.interiors[activeHouseId];
  if (interior && interior.views[currentRoomView]) {
    interiorCamTarget.copy(interior.views[currentRoomView].camPos);
    interiorLookTarget.copy(interior.views[currentRoomView].lookAt);
    hintEl.textContent = interior.views[currentRoomView].hint;
  }
}

paintDoneBtn.addEventListener('click', closePaintMode);

function setRoomView(viewName) {
  const interior = birdhouseSystem.interiors[activeHouseId];
  if (!interior || !interior.views[viewName]) return;

  isMonitorZoomed = false;
  isMixerZoomed = false;
  hoveredMonitor = false;
  hoveredMixerBody = false;
  activeFader = null;

  currentRoomView = viewName;
  const v = interior.views[viewName];

  interiorCamTarget.copy(v.camPos);
  interiorLookTarget.copy(v.lookAt);
  projectCard.classList.add('hidden');
  hintEl.textContent = v.hint;

  if (v.leftLabel) {
    turnLeftBtn.textContent = v.leftLabel;
    turnLeftBtn.classList.remove('hidden');
  } else {
    turnLeftBtn.classList.add('hidden');
  }

  if (v.rightLabel) {
    turnRightBtn.textContent = v.rightLabel;
    turnRightBtn.classList.remove('hidden');
  } else {
    turnRightBtn.classList.add('hidden');
  }
}

function turnRoom(direction) {
  if (direction === 'LEFT') {
    if (currentRoomView === 'RIGHT') setRoomView('CENTER');
    else if (currentRoomView === 'CENTER') setRoomView('LEFT');
  } else if (direction === 'RIGHT') {
    if (currentRoomView === 'LEFT') setRoomView('CENTER');
    else if (currentRoomView === 'CENTER') setRoomView('RIGHT');
  }
}

turnLeftBtn.addEventListener('click', () => turnRoom('LEFT'));
turnRightBtn.addEventListener('click', () => turnRoom('RIGHT'));

function enterHouse(house) {
  appMode = 'ENTERING_HOUSE';
  activeHouseId = house.id;
  transitionTime = 0;
  swappedScene = false;
  hoveredDoor = false;
  hoveredMonitor = false;
  hoveredMixerBody = false;
  hoveredControl = null;
  hoveredFader = null;
  activeFader = null;
  isMonitorZoomed = false;
  isMixerZoomed = false;
  hoveredProjectMesh = null;
  document.body.style.cursor = 'default';

  transStartPos.copy(camera.position);
  transEndPos.copy(house.holeWorldPos);

  const ahead = Math.min(currentProgress + 0.04, 0.99);
  path.getPointAt(ahead, transStartLook);
  transStartLook.y = cameraHeight - 0.15;
  transEndLook.copy(house.holeWorldPos);
}

function exitHouse() {
  const currentInterior = birdhouseSystem.interiors[activeHouseId];
  if (currentInterior && currentInterior.onExit) {
    currentInterior.onExit();
  }

  fadeOverlay.classList.add('active');
  projectCard.classList.add('hidden');
  wallNav.classList.add('hidden');
  hoveredDoor = false;
  hoveredMonitor = false;
  hoveredMixerBody = false;
  hoveredControl = null;
  hoveredFader = null;
  activeFader = null;
  isMonitorZoomed = false;
  isMixerZoomed = false;
  document.body.style.cursor = 'default';

  setTimeout(() => {
    appMode = 'FOREST';
    activeHouseId = null;
    hintEl.textContent = 'Faz scroll para explorar a floresta';
    fadeOverlay.classList.remove('active');
  }, 450);
}

function openProjectCard(project, focusData) {
  document.querySelector('#project-tag').textContent = project.tag;
  document.querySelector('#project-title').textContent = project.title;
  document.querySelector('#project-role').innerHTML = `<strong>Papel:</strong> ${project.role}`;
  document.querySelector('#project-desc').textContent = project.desc;

  const techContainer = document.querySelector('#project-tech');
  techContainer.innerHTML = project.tech.map((t) => `<span>${t}</span>`).join('');

  const linksContainer = document.querySelector('#project-links');
  const projectLinks = project.links
    ? project.links
    : project.link
      ? [{ label: 'Ver Projeto ↗', url: project.link }]
      : [];

  if (projectLinks.length > 0) {
    linksContainer.innerHTML = projectLinks
      .map(
        (item) =>
          `<a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.label}</a>`
      )
      .join('');
    linksContainer.classList.remove('hidden');
  } else {
    linksContainer.innerHTML = '';
    linksContainer.classList.add('hidden');
  }

  projectCard.classList.remove('hidden');

  interiorCamTarget.copy(focusData.focusPos);
  interiorLookTarget.copy(focusData.lookAtPos);
}

closeCardBtn.addEventListener('click', () => {
  projectCard.classList.add('hidden');
  const interior = birdhouseSystem.interiors[activeHouseId];
  if (interior && interior.views[currentRoomView]) {
    interiorCamTarget.copy(interior.views[currentRoomView].camPos);
    interiorLookTarget.copy(interior.views[currentRoomView].lookAt);
  }
});

// Redimensionamento
window.addEventListener('resize', () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// Loop de Animação Principal
const clock = new THREE.Timer();
const lookAtPoint = new THREE.Vector3();
const camForward = new THREE.Vector3();
const camRight = new THREE.Vector3();
const worldUp = new THREE.Vector3(0, 1, 0);

function animate() {
  clock.update();
  const delta = clock.getDelta();
  const elapsed = clock.getElapsed();

  if (appMode === 'FOREST') {
    const damping = 1 - Math.exp(-5 * delta);
    currentProgress += (targetProgress - currentProgress) * damping;

    const camPos = path.getPointAt(currentProgress);
    camera.position.set(camPos.x, cameraHeight, camPos.z);

    const aheadProgress = Math.min(currentProgress + 0.04, 0.99);
    path.getPointAt(aheadProgress, lookAtPoint);
    lookAtPoint.y = cameraHeight - 0.15;
    camera.lookAt(lookAtPoint);

    birdGuide.update(delta, elapsed, currentProgress, camera);

    raycaster.setFromCamera(pointer, camera);

    const houseHits = raycaster.intersectObjects(birdhouseSystem.clickableExteriors, false);
    const hitHouse = houseHits.length > 0 ? houseHits[0].object.userData.house : null;

    const boardHits = raycaster.intersectObjects(trailBoard.clickableItems, false);
    const hitBoard = !hitHouse && boardHits.length > 0 ? boardHits[0].object : null;

    if (hitHouse !== hoveredHouse || hitBoard !== hoveredBoardItem) {
      hoveredHouse = hitHouse;
      hoveredBoardItem = hitBoard;

      if (hoveredHouse) {
        document.body.style.cursor = 'pointer';
        hintEl.textContent = hoveredHouse.ready
          ? `${hoveredHouse.name} — Clica para entrar`
          : hoveredHouse.name;
      } else if (hoveredBoardItem) {
        document.body.style.cursor = 'pointer';
        hintEl.textContent = hoveredBoardItem.userData.boardItem.hint;
      } else {
        document.body.style.cursor = 'default';
        hintEl.textContent = 'Faz scroll para explorar a floresta';
      }
    }

    birdhouseSystem.houses.forEach((h) => {
      const targetScale = h === hoveredHouse ? 1.07 : 1.0;
      h.bodyGroup.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 10);
    });

    trailBoard.update(delta, elapsed, hoveredBoardItem);

    renderer.render(scene, camera);
  } else if (appMode === 'ENTERING_HOUSE') {
    transitionTime += delta;
    const t = Math.min(transitionTime / transitionDuration, 1);
    const ease = t * t * t;

    if (t < 0.72) {
      camera.position.lerpVectors(transStartPos, transEndPos, ease);
      lookAtPoint.lerpVectors(transStartLook, transEndLook, ease);
      camera.lookAt(lookAtPoint);
      renderer.render(scene, camera);
    }

    if (t >= 0.55 && !swappedScene) {
      fadeOverlay.classList.add('active');
    }

    if (t >= 0.85 && !swappedScene) {
      swappedScene = true;
      const interior = birdhouseSystem.interiors[activeHouseId];

      setRoomView('CENTER');
      camera.position.copy(interior.views.CENTER.camPos);
      interiorLookCurrent.copy(interior.views.CENTER.lookAt);
      camera.lookAt(interiorLookCurrent);

      if (interior.onEnter) {
        interior.onEnter();
      }

      wallNav.classList.remove('hidden');
    }

    if (t >= 1) {
      appMode = 'INSIDE_HOUSE';
      fadeOverlay.classList.remove('active');
    }
  } else if (appMode === 'INSIDE_HOUSE') {
    const interior = birdhouseSystem.interiors[activeHouseId];

    // Parallax lateral relativo à orientação atual da câmara (pausa enquanto arrasta um fader)
    const camLerp = 1 - Math.exp(-6 * delta);
    interiorLookCurrent.lerp(interiorLookTarget, camLerp);

    camForward.subVectors(interiorLookCurrent, interiorCamTarget).normalize();
    camRight.crossVectors(camForward, worldUp).normalize();

    const isCardOpen = !projectCard.classList.contains('hidden');
    const parallaxStrength = (isCardOpen || isMonitorZoomed || isMixerZoomed || activeFader || isPainting) ? 0.015 : 0.14;

    const targetWithParallax = interiorCamTarget
      .clone()
      .addScaledVector(camRight, pointer.x * parallaxStrength);
    targetWithParallax.y += pointer.y * (parallaxStrength * 0.7);

    camera.position.lerp(targetWithParallax, camLerp);
    camera.lookAt(interiorLookCurrent);

    // Raycasting interior: porta + faders + botões + corpo da mesa + monitor + módulos
    raycaster.setFromCamera(pointer, camera);

    const doorHits = raycaster.intersectObjects(interior.doorHitMeshes, false);
    const isDoorHovered = doorHits.length > 0;

    const faderHitMeshes = interior.mixerFaders ? interior.mixerFaders.map((f) => f.hitZone) : [];
    const faderHits = faderHitMeshes.length > 0 ? raycaster.intersectObjects(faderHitMeshes, false) : [];
    const hitFader = faderHits.length > 0 ? faderHits[0].object.userData.fader : null;

    const paintHits = interior.paintCanvasMeshes && interior.paintCanvasMeshes.length > 0
    ? raycaster.intersectObjects(interior.paintCanvasMeshes, false)
    : [];
    const isPaintHovered = !isPainting && paintHits.length > 0;

    const controlHits = interior.mixerControls && interior.mixerControls.length > 0
      ? raycaster.intersectObjects(interior.mixerControls, false)
      : [];
    const hitControl = !hitFader && controlHits.length > 0 ? controlHits[0].object : null;

    const mixerBodyHits = interior.mixerBodyMeshes && interior.mixerBodyMeshes.length > 0
      ? raycaster.intersectObjects(interior.mixerBodyMeshes, false)
      : [];
    const isMixerHovered = !hitFader && !hitControl && mixerBodyHits.length > 0;

    const monitorHits = raycaster.intersectObjects(interior.monitorMeshes, false);
    const isMonitorHovered = monitorHits.length > 0;

    const projectHits = raycaster.intersectObjects(interior.interactiveObjects, false);
    const hitProj = projectHits.length > 0 ? projectHits[0].object : null;

    if (
      !activeFader &&
      (isDoorHovered !== hoveredDoor ||
        hitFader !== hoveredFader ||
        hitControl !== hoveredControl ||
        isMixerHovered !== hoveredMixerBody ||
        isMonitorHovered !== hoveredMonitor ||
        hitProj !== hoveredProjectMesh ||
        isPaintHovered !== hoveredPaintCanvas)
    ) {
      hoveredDoor = isDoorHovered;
      hoveredFader = hitFader;
      hoveredControl = hitControl;
      hoveredMixerBody = isMixerHovered;
      hoveredMonitor = isMonitorHovered;
      hoveredProjectMesh = hitProj;
      hoveredPaintCanvas = isPaintHovered;

      if (hoveredDoor) {
        hintEl.textContent = 'Clica na porta para voltar à floresta';
      } else if (hoveredPaintCanvas) {
        hintEl.textContent = 'Quadro em Branco — Clica para abrir os pincéis e pintar';
      } else if (hoveredFader) {
        hintEl.textContent = `Fader ${hoveredFader.label} — Clica e arrasta para ajustar o volume`;
      } else if (hoveredControl) {
        hintEl.textContent = hoveredControl.userData.control.controlHint;
      } else if (hoveredMixerBody) {
        hintEl.textContent = isMixerZoomed
          ? 'Clica na mesa para afastar'
          : 'Clica na mesa de mistura para aproximar e operar os faders';
      } else if (hoveredMonitor) {
        hintEl.textContent = isMonitorZoomed
          ? 'Clica para afastar do ecrã'
          : 'Clica no ecrã para ler mais de perto';
      } else if (hoveredProjectMesh) {
        hintEl.textContent = `${hoveredProjectMesh.userData.project.title} — Clica para ver detalhes`;
      } else if (!isMonitorZoomed && !isMixerZoomed) {
        hintEl.textContent = interior.views[currentRoomView].hint;
      }
    }

    const hoveredGroup = hoveredProjectMesh ? hoveredProjectMesh.userData.parentGroup : null;
    interior.update(elapsed, delta, hoveredGroup, hoveredDoor, hoveredControl, activeFader || hoveredFader);

    if (activeFader || hoveredFader) {
      document.body.style.cursor = 'ns-resize';
    } else if (
      hoveredDoor ||
      hoveredPaintCanvas ||
      hoveredControl ||
      hoveredMixerBody ||
      hoveredMonitor ||
      hoveredProjectMesh
    ) {
      document.body.style.cursor = 'pointer';
    } else {
      document.body.style.cursor = 'default';
    }

    renderer.render(interior.scene, camera);
  }

  requestAnimationFrame(animate);
}

animate();