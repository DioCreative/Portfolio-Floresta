import * as THREE from 'three';

// Variáveis globais =====================================================================
const PROFILE_CONFIG = {
    youtube: {
        label: 'YouTube',
        handle: '@DioCreative',
        url: 'https://www.youtube.com/@DioCreat1ve',
    },
    linkedin: {
        label: 'LinkedIn',
        handle: 'Diogo Pinto',
        url: 'https://www.linkedin.com/in/diogo-c-759945259/',
    },
    about: {
        tag: 'Sobre Mim',
        title: 'Olá, eu sou o Diogo!',
        paragraphs: [
            'Sou estudante de Engenharia Informática e um criador multidisciplinar que gosta de perceber como tudo funciona por dentro — desde circuitos lógicos e código até ao som ao vivo e ao desenho.',
            'Esta floresta representa as três áreas que mais me definem: a programação e o desenvolvimento de sistemas (Casinha 01), a engenharia de som, mistura ao vivo e música no geral (Casinha 02) e a arte e ilustração (Casinha 03).',
            'Se tens alguma ideia de projeto, sugestão ou queres simplesmente deixar uma nota da tua passagem por aqui, usa o mural de pedidos ao lado! :)',
        ],
    },
};

const BOARD_COLORS = {
    woodDark: 0x4a3222,
    woodFrame: 0x5c3d28,
    cork: 0xb08456,
    roof: 0x2f5e36,
    lamp: 0xffd8a8,
    waitingBirdBody: 0x3b82f6,
    waitingBirdWing: 0x1e293b,
    waitingBirdBeak: 0xf4c430,
    waitingBirdEye: 0x111111,
};

const BOARD_POSITIONS = {
    pathEndT: 0.992,
    pathLookBackT: 0.92,
    waitingBirdLocal: new THREE.Vector3(0.24, 2.78, 0.01),
    guidePerchLocal: new THREE.Vector3(-0.22, 2.78, 0.01),
};

const NOTE_SLOTS = [
    { x: 0.14, y: 1.36, rot:  0.05, pinCol: 0x16a34a },
    { x: 0.43, y: 1.35, rot: -0.04, pinCol: 0x2563eb },
    { x: 0.72, y: 1.36, rot:  0.03, pinCol: 0xdc2626 },
    { x: 1.01, y: 1.35, rot: -0.05, pinCol: 0x9333ea },
];

const ANIM_CONFIG = {
    cardHoverScale: 1.07,
    cardHoverZOffset: 0.015,
    cardHoverLerp: 12,
};

const STORAGE_KEY = 'floresta_portfolio_requests_v1';

const DEFAULT_NOTES = [
    { author: 'Visitante', text: 'Adorei a mesa de som na Casinha 02!', color: '#fef08a' },
    { author: 'Explorador', text: 'Faz mais vídeos de eletrónica no canal!', color: '#bae6fd' },
];
// =======================================================================================

// Geometrias e materiais partilhados
const SHARED_PIN_GEO = new THREE.SphereGeometry(0.024, 10, 10);
const SHARED_NOTE_GEO = new THREE.PlaneGeometry(0.26, 0.26);
const pinMaterialCache = new Map();

function addPushpin(parentGroup, x, y, z, colorHex = 0xdc2626) {
    if (!pinMaterialCache.has(colorHex)) {
        pinMaterialCache.set(
            colorHex,
            new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.3, metalness: 0.2 })
        );
    }
    const head = new THREE.Mesh(SHARED_PIN_GEO, pinMaterialCache.get(colorHex));
    head.position.set(x, y, z + 0.014);
    parentGroup.add(head);
}

// =======================================================================================
// GERADORES DE TEXTURAS PARA AS FOLHAS E CARTÕES DO QUADRO
// =======================================================================================
function createBoardHeaderTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#2b1b10';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

    ctx.fillStyle = '#fef3c7';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FIM DO TRILHO · SOBRE MIM & PEDIDOS', canvas.width / 2, canvas.height / 2 + 2);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function createAboutSheetTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 560;
    canvas.height = 680;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#fcf8f0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let y = 135; y < canvas.height - 50; y += 34) {
        ctx.moveTo(36, y);
        ctx.lineTo(canvas.width - 36, y);
    }
    ctx.stroke();

    ctx.strokeStyle = 'rgba(239, 68, 68, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(54, 24);
    ctx.lineTo(54, canvas.height - 24);
    ctx.stroke();

    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillText(PROFILE_CONFIG.about.title, 72, 76);

    ctx.fillStyle = '#047857';
    ctx.font = 'bold 17px monospace';
    ctx.fillText('ENGENHARIA · SOM · ARTE', 72, 108);

    const lines = [
        'Estudante de Engenharia',
        'Informática, técnico de som',
        'ao vivo e ilustrador.',
        '',
        'Criei esta floresta para',
        'juntar código, música e arte',
        'num só lugar interativo.',
        '',
        'Explora as 3 casinhas pelo',
        'caminho ou deixa um pedido',
        'no mural ao lado!',
    ];

    ctx.fillStyle = '#334155';
    ctx.font = '22px Georgia, serif';
    lines.forEach((line, i) => {
        ctx.fillText(line, 72, 162 + i * 34);
    });

    ctx.fillStyle = '#b45309';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('[ Clica na folha para ler tudo ↗ ]', 72, canvas.height - 34);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function createSocialCardTexture(platform) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 192;
    const ctx = canvas.getContext('2d');

    const isYT = platform === 'youtube';
    const data = isYT ? PROFILE_CONFIG.youtube : PROFILE_CONFIG.linkedin;

    ctx.fillStyle = isYT ? '#fef2f2' : '#eff6ff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = isYT ? '#dc2626' : '#2563eb';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

    ctx.fillStyle = isYT ? '#dc2626' : '#1d4ed8';
    ctx.beginPath();
    ctx.roundRect(28, 42, 108, 108, 20);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    if (isYT) {
        ctx.beginPath();
        ctx.moveTo(68, 70);
        ctx.lineTo(106, 96);
        ctx.lineTo(68, 122);
        ctx.closePath();
        ctx.fill();
    } else {
        ctx.font = 'bold 62px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('in', 82, 98);
        ctx.textAlign = 'start';
        ctx.textBaseline = 'alphabetic';
    }

    ctx.fillStyle = isYT ? '#991b1b' : '#1e3a8a';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(data.label, 158, 86);

    ctx.fillStyle = '#334155';
    ctx.font = 'bold 24px monospace';
    ctx.fillText(data.handle, 158, 126);

    ctx.fillStyle = '#64748b';
    ctx.font = '17px monospace';
    ctx.fillText('Clica para abrir ↗', 158, 158);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function createAddRequestButtonTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 176;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#fef08a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.setLineDash([12, 8]);
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 6;
    ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);
    ctx.setLineDash([]);

    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 32px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('+ DEIXAR UM PEDIDO', canvas.width / 2, 74);

    ctx.fillStyle = '#92400e';
    ctx.font = '21px Georgia, serif';
    ctx.fillText('Clica para afixar a tua nota no quadro', canvas.width / 2, 122);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function createStickyNoteTexture(note) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = note.color || '#fef08a';
    ctx.fillRect(0, 0, 256, 256);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(0, 0, 256, 28);

    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 20px Georgia, serif';
    const words = note.text.split(' ');
    const lines = [];
    let currentLine = '';

    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        const test = currentLine ? `${currentLine} ${word}` : word;
        if (ctx.measureText(test).width > 212 && currentLine) {
            lines.push(currentLine);
            currentLine = word;
            if (lines.length >= 5) break;
        } else {
            currentLine = test;
        }
    }
    if (currentLine && lines.length < 5) lines.push(currentLine);

    lines.forEach((l, idx) => {
        ctx.fillText(l, 22, 68 + idx * 28);
    });

    ctx.fillStyle = '#475569';
    ctx.font = 'italic 18px monospace';
    ctx.fillText(`— ${note.author || 'Anónimo'}`, 22, 228);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

// Constrói o pássaro companheiro que fica à espera no topo do placar
function createWaitingBird() {
    const bird = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({ color: BOARD_COLORS.waitingBirdBody, flatShading: true });
    const wingMat = new THREE.MeshStandardMaterial({ color: BOARD_COLORS.waitingBirdWing, flatShading: true });
    const beakMat = new THREE.MeshStandardMaterial({ color: BOARD_COLORS.waitingBirdBeak, flatShading: true });
    const eyeMat  = new THREE.MeshStandardMaterial({ color: BOARD_COLORS.waitingBirdEye, roughness: 0.2 });

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 7, 6), bodyMat);
    body.scale.set(0.85, 0.85, 1.35);
    body.position.y = 0.135;
    bird.add(body);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.255, 0.16);
    bird.add(headGroup);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 7, 6), bodyMat);
    headGroup.add(head);

    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 5), beakMat);
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, -0.01, 0.12);
    headGroup.add(beak);

    const eyeGeo = new THREE.SphereGeometry(0.02, 5, 5);
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(0.054, 0.025, 0.074);
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(-0.054, 0.025, 0.074);
    headGroup.add(leftEye, rightEye);

    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 4), wingMat);
    tail.rotation.x = -Math.PI / 2.3;
    tail.position.set(0, 0.155, -0.25);
    bird.add(tail);

    const leftInnerGeo = new THREE.BoxGeometry(0.14, 0.024, 0.13);
    leftInnerGeo.translate(0.07, 0, 0);
    const leftInnerWing = new THREE.Mesh(leftInnerGeo, wingMat);
    leftInnerWing.position.set(0.12, 0.20, 0.01);
    leftInnerWing.rotation.set(0.52, 0.15, -1.52);
    bird.add(leftInnerWing);

    const rightInnerGeo = new THREE.BoxGeometry(0.14, 0.024, 0.13);
    rightInnerGeo.translate(-0.07, 0, 0);
    const rightInnerWing = new THREE.Mesh(rightInnerGeo, wingMat);
    rightInnerWing.position.set(-0.12, 0.20, 0.01);
    rightInnerWing.rotation.set(0.52, -0.15, 1.52);
    bird.add(rightInnerWing);

    let headTiltTimer = 1.4;
    let targetHeadTilt = 0.25;

    function update(delta, elapsedTime) {
        const breath = (Math.sin(elapsedTime * 3.2 + 1.0) + 1) * 0.3;
        body.scale.set(0.85 + breath * 0.04, 0.85 + breath * 0.03, 1.35 + breath * 0.12);
        body.position.z = breath * 0.018;

        headTiltTimer -= delta;
        if (headTiltTimer <= 0) {
            if (targetHeadTilt !== 0 && Math.random() < 0.6) {
                targetHeadTilt = 0;
                headTiltTimer = 1.6 + Math.random() * 2.2;
            } else {
                const dir = targetHeadTilt !== 0 ? -Math.sign(targetHeadTilt) : (Math.random() < 0.5 ? -1 : 1);
                targetHeadTilt = dir * (0.28 + Math.random() * 0.22);
                headTiltTimer = 0.9 + Math.random() * 1.2;
            }
        }
        headGroup.rotation.z = THREE.MathUtils.lerp(
            headGroup.rotation.z,
            targetHeadTilt,
            1 - Math.exp(-14 * delta)
        );
    }

    return { mesh: bird, update };
}

// =======================================================================================
// CONSTRUÇÃO DO QUADRO INTERATIVO NO FINAL DO CAMINHO
// =======================================================================================
export function createTrailBoard(forestScene, path) {
    let savedNotes = [...DEFAULT_NOTES];
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) {
                savedNotes = parsed;
            }
        }
    } catch {
        // Ignora caso o storage esteja bloqueado
    }

    const endPoint = path.getPointAt(BOARD_POSITIONS.pathEndT);
    const lookBackPoint = path.getPointAt(BOARD_POSITIONS.pathLookBackT);

    const boardGroup = new THREE.Group();
    boardGroup.position.set(endPoint.x, 0, endPoint.z);
    boardGroup.lookAt(lookBackPoint.x, 0, lookBackPoint.z);
    forestScene.add(boardGroup);

    const woodDarkMat  = new THREE.MeshStandardMaterial({ color: BOARD_COLORS.woodDark, roughness: 0.85 });
    const woodFrameMat = new THREE.MeshStandardMaterial({ color: BOARD_COLORS.woodFrame, roughness: 0.8 });
    const corkMat      = new THREE.MeshStandardMaterial({ color: BOARD_COLORS.cork, roughness: 0.95 });
    const roofMat      = new THREE.MeshStandardMaterial({ color: BOARD_COLORS.roof, roughness: 0.75, flatShading: true });

    // 1. Dois postes laterais (partilham geometria e material)
    const postGeo = new THREE.CylinderGeometry(0.09, 0.11, 2.75, 8);
    [-1.32, 1.32].forEach((px) => {
        const post = new THREE.Mesh(postGeo, woodDarkMat);
        post.position.set(px, 1.375, 0);
        post.castShadow = true;
        boardGroup.add(post);
    });

    // 2. Moldura e fundo de cortiça
    const frameBack = new THREE.Mesh(new THREE.BoxGeometry(2.68, 1.68, 0.10), woodFrameMat);
    frameBack.position.set(0, 1.72, 0);
    frameBack.castShadow = true;
    frameBack.receiveShadow = true;
    boardGroup.add(frameBack);

    const corkBoard = new THREE.Mesh(new THREE.BoxGeometry(2.48, 1.48, 0.11), corkMat);
    corkBoard.position.set(0, 1.72, 0.005);
    corkBoard.receiveShadow = true;
    boardGroup.add(corkBoard);

    // 3. Pequeno telhado de duas águas no topo do quadro (partilha geometria)
    const roofPanelGeo = new THREE.BoxGeometry(2.92, 0.07, 0.42);
    const roofLeft = new THREE.Mesh(roofPanelGeo, roofMat);
    roofLeft.position.set(0, 2.66, 0.14);
    roofLeft.rotation.x = 0.42;
    roofLeft.castShadow = true;

    const roofRight = new THREE.Mesh(roofPanelGeo, roofMat);
    roofRight.position.set(0, 2.66, -0.14);
    roofRight.rotation.x = -0.42;
    roofRight.castShadow = true;

    const ridgeBeam = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.08, 0.10), woodDarkMat);
    ridgeBeam.position.set(0, 2.74, 0);
    boardGroup.add(roofLeft, roofRight, ridgeBeam);

    // 4. Pássaro companheiro à espera no topo do telhado
    const waitingBird = createWaitingBird();
    waitingBird.mesh.position.copy(BOARD_POSITIONS.waitingBirdLocal);
    waitingBird.mesh.rotation.y = -0.25;
    boardGroup.add(waitingBird.mesh);

    boardGroup.updateMatrixWorld(true);
    const guidePerchWorldPos = boardGroup.localToWorld(BOARD_POSITIONS.guidePerchLocal.clone());

    // Tabuleta de título no topo da moldura
    const headerPlaque = new THREE.Mesh(
        new THREE.BoxGeometry(1.65, 0.24, 0.04),
        new THREE.MeshStandardMaterial({ map: createBoardHeaderTexture(), roughness: 0.6 })
    );
    headerPlaque.position.set(0, 2.48, 0.06);
    boardGroup.add(headerPlaque);

    const boardLamp = new THREE.PointLight(BOARD_COLORS.lamp, 1.4, 4.5);
    boardLamp.position.set(0, 2.45, 0.55);
    boardGroup.add(boardLamp);

    // ===================================================================================
    // ELEMENTOS INTERATIVOS AFIXADOS NO QUADRO
    // ===================================================================================
    const clickableItems = [];
    const interactiveCards = [];

    function registerInteractiveCard(mesh, data) {
        mesh.userData.boardItem = data;
        mesh.userData.baseZ = mesh.position.z;
        clickableItems.push(mesh);
        interactiveCards.push(mesh);
    }

    // A. Folha "Sobre Mim"
    const aboutSheet = new THREE.Mesh(
        new THREE.PlaneGeometry(0.98, 1.18),
        new THREE.MeshBasicMaterial({ map: createAboutSheetTexture() })
    );
    aboutSheet.position.set(-0.66, 1.70, 0.066);
    aboutSheet.rotation.z = 0.025;
    boardGroup.add(aboutSheet);
    addPushpin(boardGroup, -0.66, 2.24, 0.066, 0xdc2626);

    registerInteractiveCard(aboutSheet, {
        type: 'ABOUT',
        hint: 'Folha "Sobre Mim" — Clica para ler a apresentação completa',
    });

    // B & C. Cartões Sociais (partilham geometria)
    const socialCardGeo = new THREE.PlaneGeometry(0.60, 0.23);

    const ytCard = new THREE.Mesh(
        socialCardGeo,
        new THREE.MeshBasicMaterial({ map: createSocialCardTexture('youtube') })
    );
    ytCard.position.set(0.24, 2.15, 0.066);
    ytCard.rotation.z = -0.03;
    boardGroup.add(ytCard);
    addPushpin(boardGroup, 0.24, 2.24, 0.066, 0xdc2626);

    registerInteractiveCard(ytCard, {
        type: 'LINK',
        url: PROFILE_CONFIG.youtube.url,
        hint: `YouTube (${PROFILE_CONFIG.youtube.handle}) — Clica para abrir o canal`,
    });

    const liCard = new THREE.Mesh(
        socialCardGeo,
        new THREE.MeshBasicMaterial({ map: createSocialCardTexture('linkedin') })
    );
    liCard.position.set(0.88, 2.15, 0.066);
    liCard.rotation.z = 0.02;
    boardGroup.add(liCard);
    addPushpin(boardGroup, 0.88, 2.24, 0.066, 0x2563eb);

    registerInteractiveCard(liCard, {
        type: 'LINK',
        url: PROFILE_CONFIG.linkedin.url,
        hint: `LinkedIn (${PROFILE_CONFIG.linkedin.handle}) — Clica para abrir o perfil`,
    });

    // D. Botão "+ Deixar um Pedido"
    const addRequestCard = new THREE.Mesh(
        new THREE.PlaneGeometry(1.18, 0.34),
        new THREE.MeshBasicMaterial({ map: createAddRequestButtonTexture() })
    );
    addRequestCard.position.set(0.56, 1.80, 0.066);
    boardGroup.add(addRequestCard);
    addPushpin(boardGroup, 0.04, 1.93, 0.066, 0xf59e0b);
    addPushpin(boardGroup, 1.08, 1.93, 0.066, 0xf59e0b);

    registerInteractiveCard(addRequestCard, {
        type: 'ADD_REQUEST',
        hint: 'Mural de Pedidos — Clica para escrever e afixar uma nota no quadro',
    });

    // E. Post-its de Pedidos Afixados
    const noteMeshes = NOTE_SLOTS.map((slot) => {
        const noteMesh = new THREE.Mesh(
            SHARED_NOTE_GEO,
            new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        noteMesh.position.set(slot.x, slot.y, 0.067);
        noteMesh.rotation.z = slot.rot;
        boardGroup.add(noteMesh);
        addPushpin(boardGroup, slot.x, slot.y + 0.105, 0.067, slot.pinCol);
        return noteMesh;
    });

    function renderPinnedNotes() {
        const recent = savedNotes.slice(-4);
        noteMeshes.forEach((mesh, idx) => {
            const note = recent[idx];
            if (note) {
                mesh.visible = true;
                if (mesh.material.map) mesh.material.map.dispose();
                mesh.material.map = createStickyNoteTexture(note);
                mesh.material.needsUpdate = true;
                mesh.userData.boardItem = {
                    type: 'READ_NOTE',
                    note,
                    hint: `Pedido de ${note.author} — Clica para abrir e ler`,
                };
                if (!clickableItems.includes(mesh)) {
                    clickableItems.push(mesh);
                    interactiveCards.push(mesh);
                    mesh.userData.baseZ = mesh.position.z;
                }
            } else {
                mesh.visible = false;
            }
        });
    }

    renderPinnedNotes();

    // ===================================================================================
    // LIGAÇÃO COM O MODAL HTML (SOBRE MIM / ESCREVER PEDIDO / LER PEDIDO)
    // ===================================================================================
    const modalEl = document.querySelector('#board-modal');
    const modalAboutView = document.querySelector('#modal-about-view');
    const modalFormView = document.querySelector('#modal-form-view');
    const modalNoteView = document.querySelector('#modal-note-view');
    const closeModalBtn = document.querySelector('#close-board-modal');
    const requestForm = document.querySelector('#request-form');
    const authorInput = document.querySelector('#req-author');
    const textInput = document.querySelector('#req-text');
    const colorInput = document.querySelector('#req-color');

    const notePreviewBox = document.querySelector('#note-preview-box');
    const noteModalText = document.querySelector('#note-modal-text');
    const noteModalAuthor = document.querySelector('#note-modal-author');

    document.querySelector('#about-modal-tag').textContent = PROFILE_CONFIG.about.tag;
    document.querySelector('#about-modal-title').textContent = PROFILE_CONFIG.about.title;
    const aboutBodyEl = document.querySelector('#about-modal-body');
    aboutBodyEl.innerHTML = PROFILE_CONFIG.about.paragraphs.map((p) => `<p>${p}</p>`).join('');

    function openAboutModal() {
        modalAboutView.classList.remove('hidden');
        modalFormView.classList.add('hidden');
        modalNoteView.classList.add('hidden');
        modalEl.classList.remove('hidden');
    }

    function openRequestModal() {
        modalAboutView.classList.add('hidden');
        modalFormView.classList.remove('hidden');
        modalNoteView.classList.add('hidden');
        modalEl.classList.remove('hidden');
        authorInput.focus();
    }

    function openNoteModal(note) {
        modalAboutView.classList.add('hidden');
        modalFormView.classList.add('hidden');
        modalNoteView.classList.remove('hidden');

        notePreviewBox.style.background = note.color || '#fef08a';
        noteModalText.textContent = note.text;
        noteModalAuthor.textContent = `— ${note.author || 'Anónimo'}`;

        modalEl.classList.remove('hidden');
    }

    function closeModal() {
        modalEl.classList.add('hidden');
    }

    closeModalBtn.addEventListener('click', closeModal);
    modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl) closeModal();
    });

    requestForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = textInput.value.trim();
        if (!text) return;

        const author = authorInput.value.trim() || 'Visitante';
        const color = colorInput.value || '#fef08a';

        savedNotes.push({ author, text, color });
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(savedNotes.slice(-12)));
        } catch {
            // Ignora
        }

        renderPinnedNotes();
        textInput.value = '';
        closeModal();
    });

    function handleClick(mesh) {
        const item = mesh?.userData?.boardItem;
        if (!item) return;

        if (item.type === 'ABOUT') {
            openAboutModal();
        } else if (item.type === 'LINK' && item.url) {
            window.open(item.url, '_blank', 'noopener,noreferrer');
        } else if (item.type === 'ADD_REQUEST') {
            openRequestModal();
        } else if (item.type === 'READ_NOTE' && item.note) {
            openNoteModal(item.note);
        }
    }

    function update(delta, elapsedTime, hoveredMesh) {
        waitingBird.update(delta, elapsedTime);

        const lerpFactor = 1 - Math.exp(-ANIM_CONFIG.cardHoverLerp * delta);
        for (let i = 0; i < interactiveCards.length; i++) {
            const card = interactiveCards[i];
            const isHov = card === hoveredMesh;
            const targetScale = isHov ? ANIM_CONFIG.cardHoverScale : 1.0;
            const targetZ = isHov ? card.userData.baseZ + ANIM_CONFIG.cardHoverZOffset : card.userData.baseZ;

            if (Math.abs(card.scale.x - targetScale) > 0.0005 || Math.abs(card.position.z - targetZ) > 0.0002) {
                const nextS = THREE.MathUtils.lerp(card.scale.x, targetScale, lerpFactor);
                card.scale.set(nextS, nextS, 1);
                card.position.z = THREE.MathUtils.lerp(card.position.z, targetZ, lerpFactor);
            }
        }
    }

    return {
        clickableItems,
        guidePerchWorldPos,
        handleClick,
        update,
        isModalOpen: () => !modalEl.classList.contains('hidden'),
        closeModal,
    };
}