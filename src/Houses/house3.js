import * as THREE from 'three';
import { createBaseCabinRoom } from '../cabinBase.js';

// Variáveis globais =====================================================================
const ROOM_CONFIG = {
    wallColor: 0xdfd5c5,
    floorColor: 0x8f6849,
    ceilingColor: 0x6b4c35,
    trimColor: 0x4a3222,
    signText: 'CASINHA 03 · ART GALLERY',
    signBorder: '#10b981',
    lampColor: 0xffdfba,
};

const COLORS = {
    rugOuter: 0x065f46,
    rugInner: 0xb45309,
    easelWood: 0x5c3a21,
    goldFrame: 0xb45309,
    matBoard: 0xfaf6ee,
    trackMetal: 0x1e293b,
    bracketMetal: 0x0f172a,
    ledStrip: 0xfffbeb,
    galleryLight: 0xffedd5,
    canvasPaper: '#faf6ee',
};

const ANIM_CONFIG = {
    hoverScale: 1.06,
    doorOpenAngle: 0.52,
};

const CAMERA_VIEWS = {
    CENTER: {
        camPos: new THREE.Vector3(0, 1.85, 0.45),
        lookAt: new THREE.Vector3(0, 1.85, -3.2),
        leftLabel: '◀ Tela & Info',
        rightLabel: 'Galeria ▶',
        hint: 'Clica na porta para sair ou explora a Tela de Pintura e a Galeria',
    },
    LEFT: {
        camPos: new THREE.Vector3(0.25, 1.94, 0.0),
        lookAt: new THREE.Vector3(-3.4, 1.94, 0.0),
        leftLabel: null,
        rightLabel: 'Porta ▶',
        hint: 'Clica no Quadro em Branco para pintar ou na Moldura para ler',
    },
    RIGHT: {
        camPos: new THREE.Vector3(-0.45, 1.95, 0.35),
        lookAt: new THREE.Vector3(3.4, 1.95, 0.35),
        leftLabel: '◀ Porta',
        rightLabel: null,
        hint: 'Galeria de Desenhos — clica num quadro para ver de perto',
    },
};

const MONITOR_FOCUS = {
    camPos: new THREE.Vector3(-1.45, 1.94, -1.12),
    lookAt: new THREE.Vector3(-3.40, 1.94, -1.12),
};

const PAINT_FOCUS = {
    camPos: new THREE.Vector3(-1.35, 1.94, 1.12),
    lookAt: new THREE.Vector3(-3.38, 1.94, 1.12),
};

const GALLERY_ART_CONFIGS = [
    {
        z: -1.45,
        url: './images/art/img1.jpg',
        isPortrait: true,
        frameW: 1.12,
        frameH: 1.48,
        frameColor: 0x4a3222,
    },
    {
        z: 0.25,
        url: './images/art/img2.jpg',
        isPortrait: false,
        frameW: 1.56,
        frameH: 1.16,
        frameColor: 0x92400e,
    },
    {
        z: 2.02,
        url: './images/art/img3.jpg',
        isPortrait: false,
        frameW: 1.56,
        frameH: 1.16,
        frameColor: 0x4a3222,
    },
];

const HOUSE_3_ARTWORKS = [
    {
        id: 'art-ice-leaf',
        tag: 'Lápis de Cor · Textura & Transparência',
        title: 'Folha no Gelo',
        role: 'Desenho manual a lápis de cor',
        desc: 'Estudo de transparência, refração de luz e contraste térmico entre uma folha orgânica preservada no interior de um cubo de gelo a derreter.',
        tech: ['Lápis de Cor', 'Transparência', 'Textura Orgânica'],
        link: '',
    },
    {
        id: 'art-still-life',
        tag: 'Observação · Luz & Sombra',
        title: 'Natureza-Morta com Candeeiro',
        role: 'Estudo de iluminação direcional e volume',
        desc: 'Composição de objetos do quotidiano focada na incidência de luz quente, gradação tonal sobre superfícies curvas e projeção de sombras.',
        tech: ['Luz & Sombra', 'Volume', 'Observação Direta'],
        link: '',
    },
    {
        id: 'art-chess-knight',
        tag: 'Perspetiva · Contraste & Composição',
        title: 'O Cavaleiro no Tabuleiro',
        role: 'Ilustração a lápis de cor',
        desc: 'Construção em perspetiva de um tabuleiro de xadrez com foco dramático de luz central e contraste escuro — ligando o desenho manual ao universo do xadrez.',
        tech: ['Perspetiva', 'Contraste Tonal', 'Composição'],
        link: '',
    },
];
// =======================================================================================

function createArtInfoBoardTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 560;
    canvas.height = 680;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = COLORS.canvasPaper;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

    ctx.fillStyle = '#047857';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('CASINHA 03 · ATELIER DE ARTE', 48, 72);

    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText('O Olhar Criativo', 48, 114);

    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(48, 134);
    ctx.lineTo(260, 134);
    ctx.stroke();

    const paragraphs = [
        'Além da programação e do som,',
        'o desenho e a ilustração fazem',
        'parte da forma como observo o',
        'mundo, a luz e a perspetiva.',
        '',
        'Nesta casinha podes:',
        '',
        '1. Pintar no Quadro ao lado:',
        '   Clica na tela em branco para',
        '   abrir os pincéis, escolher',
        '   cores e deixar a tua marca',
        '   na parede do atelier.',
        '',
        '2. Visitar a Galeria (▶):',
        '   Vira a câmara para a direita',
        '   e clica nos meus desenhos',
        '   para ver detalhes.',
    ];

    paragraphs.forEach((line, idx) => {
        const y = 178 + idx * 27;
        if (line.startsWith('1.') || line.startsWith('2.')) {
            ctx.fillStyle = '#9a3412';
            ctx.font = 'bold 20px Georgia, serif';
        } else {
            ctx.fillStyle = '#334155';
            ctx.font = '19px Georgia, serif';
        }
        ctx.fillText(line, 48, y);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function createGalleryArtworkTexture(imageUrl, isPortrait) {
    const canvas = document.createElement('canvas');
    canvas.width = isPortrait ? 512 : 768;
    canvas.height = isPortrait ? 768 : 512;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#ede6d8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    const img = new Image();
    img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        const x = (canvas.width - w) / 2;
        const y = (canvas.height - h) / 2;
        ctx.drawImage(img, x, y, w, h);
        texture.needsUpdate = true;
    };
    img.src = imageUrl;

    return texture;
}

function createPlaqueTexture(title) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 80;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, '#f59e0b');
    grad.addColorStop(0.5, '#d97706');
    grad.addColorStop(1, '#b45309');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, canvas.width - 12, canvas.height - 12);

    let fontSize = 28;
    ctx.font = `bold ${fontSize}px Georgia, serif`;
    while (ctx.measureText(title).width > canvas.width - 44 && fontSize > 16) {
        fontSize -= 2;
        ctx.font = `bold ${fontSize}px Georgia, serif`;
    }

    ctx.fillStyle = '#1c0a00';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, canvas.width / 2, canvas.height / 2 + 1);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

// =======================================================================================
// CONSTRUÇÃO DA CASINHA 3 (ATELIER DE ARTE & GALERIA)
// =======================================================================================
export function buildHouse3Interior() {
    const { roomScene, doorPivot, doorHitMeshes, doorRingMat } = createBaseCabinRoom(ROOM_CONFIG);

    const rugOuter = new THREE.Mesh(
        new THREE.CircleGeometry(1.6, 32),
        new THREE.MeshStandardMaterial({ color: COLORS.rugOuter, roughness: 0.95 })
    );
    rugOuter.rotation.x = -Math.PI / 2;
    rugOuter.position.set(0, 0.008, 0.35);

    const rugInner = new THREE.Mesh(
        new THREE.CircleGeometry(1.36, 32),
        new THREE.MeshStandardMaterial({ color: COLORS.rugInner, roughness: 0.95 })
    );
    rugInner.rotation.x = -Math.PI / 2;
    rugInner.position.set(0, 0.012, 0.35);
    roomScene.add(rugOuter, rugInner);

    // ===================================================================================
    // PAREDE DA ESQUERDA (x = -3.5): QUADRO EM BRANCO PINTÁVEL + MOLDURA INFORMATIVA
    // ===================================================================================
    const paintCanvasEl = document.querySelector('#paint-canvas');
    const paintCtx = paintCanvasEl.getContext('2d');
    const paintTexture = new THREE.CanvasTexture(paintCanvasEl);
    paintTexture.colorSpace = THREE.SRGBColorSpace;

    let hasUserPainted = false;

    function resetPaintCanvas(showHintText = true) {
        paintCtx.fillStyle = COLORS.canvasPaper;
        paintCtx.fillRect(0, 0, paintCanvasEl.width, paintCanvasEl.height);

        paintCtx.strokeStyle = 'rgba(180, 165, 145, 0.14)';
        paintCtx.lineWidth = 1;
        paintCtx.beginPath();
        for (let x = 0; x < paintCanvasEl.width; x += 16) {
            paintCtx.moveTo(x, 0);
            paintCtx.lineTo(x, paintCanvasEl.height);
        }
        paintCtx.stroke();

        if (showHintText) {
            paintCtx.fillStyle = '#94a3b8';
            paintCtx.font = 'bold 26px Georgia, serif';
            paintCtx.textAlign = 'center';
            paintCtx.fillText('Tela em Branco', paintCanvasEl.width / 2, paintCanvasEl.height / 2 - 12);
            paintCtx.font = '18px monospace';
            paintCtx.fillText('(Clica aqui para abrir os pincéis e pintar)', paintCanvasEl.width / 2, paintCanvasEl.height / 2 + 22);
            paintCtx.textAlign = 'start';
        }
        paintTexture.needsUpdate = true;
    }

    resetPaintCanvas(true);

    let currentTool = 'brush';
    let currentColor = '#1e293b';
    let currentSize = 8;
    let isDrawingStroke = false;
    let lastX = 0;
    let lastY = 0;

    function getCanvasCoords(e) {
        const rect = paintCanvasEl.getBoundingClientRect();
        return {
            x: (e.clientX - rect.left) * (paintCanvasEl.width / rect.width),
            y: (e.clientY - rect.top) * (paintCanvasEl.height / rect.height),
        };
    }

    paintCanvasEl.addEventListener('pointerdown', (e) => {
        if (!hasUserPainted) {
            hasUserPainted = true;
            resetPaintCanvas(false);
        }
        isDrawingStroke = true;
        const pt = getCanvasCoords(e);
        lastX = pt.x;
        lastY = pt.y;

        paintCtx.beginPath();
        paintCtx.arc(lastX, lastY, currentSize / 2, 0, Math.PI * 2);
        paintCtx.fillStyle = currentTool === 'eraser' ? COLORS.canvasPaper : currentColor;
        paintCtx.fill();
        paintTexture.needsUpdate = true;
    });

    paintCanvasEl.addEventListener('pointermove', (e) => {
        if (!isDrawingStroke) return;
        const pt = getCanvasCoords(e);

        paintCtx.beginPath();
        paintCtx.moveTo(lastX, lastY);
        paintCtx.lineTo(pt.x, pt.y);
        paintCtx.strokeStyle = currentTool === 'eraser' ? COLORS.canvasPaper : currentColor;
        paintCtx.lineWidth = currentSize;
        paintCtx.lineCap = 'round';
        paintCtx.lineJoin = 'round';
        paintCtx.stroke();

        lastX = pt.x;
        lastY = pt.y;
        paintTexture.needsUpdate = true;
    });

    window.addEventListener('pointerup', () => {
        isDrawingStroke = false;
    });

    const toolBtns = document.querySelectorAll('.paint-tool');
    toolBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            toolBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            currentTool = btn.dataset.tool;
        });
    });

    const swatches = document.querySelectorAll('.color-swatch');
    const colorPicker = document.querySelector('#paint-color-picker');
    swatches.forEach((sw) => {
        sw.addEventListener('click', () => {
            swatches.forEach((s) => s.classList.remove('active'));
            sw.classList.add('active');
            currentColor = sw.dataset.color;
            colorPicker.value = currentColor;
            currentTool = 'brush';
            toolBtns.forEach((b) => b.classList.toggle('active', b.dataset.tool === 'brush'));
        });
    });

    colorPicker.addEventListener('input', (e) => {
        swatches.forEach((s) => s.classList.remove('active'));
        currentColor = e.target.value;
        currentTool = 'brush';
        toolBtns.forEach((b) => b.classList.toggle('active', b.dataset.tool === 'brush'));
    });

    const sizeSlider = document.querySelector('#paint-size');
    const sizeVal = document.querySelector('#paint-size-val');
    sizeSlider.addEventListener('input', (e) => {
        currentSize = Number(e.target.value);
        sizeVal.textContent = `${currentSize}px`;
    });

    document.querySelector('#paint-clear-btn').addEventListener('click', () => {
        hasUserPainted = false;
        resetPaintCanvas(true);
    });

    // 1. Quadro em Branco na parede esquerda (z = +1.12)
    const canvasGroup = new THREE.Group();
    canvasGroup.position.set(-3.38, 1.94, 1.12);
    canvasGroup.rotation.y = Math.PI / 2;
    roomScene.add(canvasGroup);

    const easelFrameMat = new THREE.MeshStandardMaterial({ color: COLORS.easelWood, roughness: 0.7 });
    const easelBorder = new THREE.Mesh(new THREE.BoxGeometry(2.26, 1.62, 0.10), easelFrameMat);
    canvasGroup.add(easelBorder);

    const canvasSurface = new THREE.Mesh(
        new THREE.PlaneGeometry(2.10, 1.47),
        new THREE.MeshBasicMaterial({ map: paintTexture })
    );
    canvasSurface.position.z = 0.055;
    canvasGroup.add(canvasSurface);

    const ledge = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.08, 0.24), easelFrameMat);
    ledge.position.set(0, -0.84, 0.08);
    canvasGroup.add(ledge);

    const jarGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.11, 12);
    [0xdc2626, 0xeab308, 0x2563eb, 0x16a34a].forEach((jarCol, idx) => {
        const jar = new THREE.Mesh(jarGeo, new THREE.MeshStandardMaterial({ color: jarCol, roughness: 0.4 }));
        jar.position.set(-0.75 + idx * 0.16, -0.74, 0.10);
        canvasGroup.add(jar);
    });

    const paintCanvasMeshes = [canvasSurface, easelBorder];

    // 2. Quadro Moldura de Informação (z = -1.12)
    const infoFrameGroup = new THREE.Group();
    infoFrameGroup.position.set(-3.40, 1.94, -1.12);
    infoFrameGroup.rotation.y = Math.PI / 2;
    roomScene.add(infoFrameGroup);

    const goldFrameMat = new THREE.MeshStandardMaterial({ color: COLORS.goldFrame, metalness: 0.45, roughness: 0.45 });
    const infoOuterFrame = new THREE.Mesh(new THREE.BoxGeometry(1.56, 1.88, 0.09), goldFrameMat);
    infoFrameGroup.add(infoOuterFrame);

    const infoBoardMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1.40, 1.72),
        new THREE.MeshBasicMaterial({ map: createArtInfoBoardTexture() })
    );
    infoBoardMesh.position.z = 0.05;
    infoFrameGroup.add(infoBoardMesh);

    const monitorMeshes = [infoBoardMesh, infoOuterFrame];

    // ===================================================================================
    // PAREDE DA DIREITA (x = +3.5): GALERIA COM OS DESENHOS
    // ===================================================================================
    const trackBar = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.07, 4.85),
        new THREE.MeshStandardMaterial({ color: COLORS.trackMetal, metalness: 0.65, roughness: 0.35 })
    );
    trackBar.position.set(3.28, 3.35, 0.35);
    roomScene.add(trackBar);

    const bracketGeo = new THREE.BoxGeometry(0.18, 0.045, 0.06);
    const bracketMat = new THREE.MeshStandardMaterial({ color: COLORS.bracketMetal, metalness: 0.7 });
    [-1.65, 0.35, 2.35].forEach((bz) => {
        const bracket = new THREE.Mesh(bracketGeo, bracketMat);
        bracket.position.set(3.41, 3.36, bz);
        roomScene.add(bracket);
    });

    const ledStrip = new THREE.Mesh(
        new THREE.BoxGeometry(0.07, 0.018, 4.76),
        new THREE.MeshBasicMaterial({ color: COLORS.ledStrip })
    );
    ledStrip.position.set(3.28, 3.306, 0.35);
    roomScene.add(ledStrip);

    // Reflexo de luz alongado ao longo do comprimento da fita LED (z de -1.95 a +2.65)
    const washCanvas = document.createElement('canvas');
    washCanvas.width = 512;
    washCanvas.height = 128;
    const wCtx = washCanvas.getContext('2d');

    const gradX = wCtx.createLinearGradient(0, 0, 512, 0);
    gradX.addColorStop(0.0, 'rgba(255, 237, 213, 0.0)');
    gradX.addColorStop(0.18, 'rgba(255, 237, 213, 0.28)');
    gradX.addColorStop(0.5, 'rgba(255, 244, 214, 0.36)');
    gradX.addColorStop(0.82, 'rgba(255, 237, 213, 0.28)');
    gradX.addColorStop(1.0, 'rgba(255, 237, 213, 0.0)');

    wCtx.fillStyle = gradX;
    wCtx.fillRect(0, 0, 512, 128);

    const gradY = wCtx.createLinearGradient(0, 0, 0, 128);
    gradY.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    gradY.addColorStop(0.45, 'rgba(255, 255, 255, 0.45)');
    gradY.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');

    wCtx.globalCompositeOperation = 'destination-in';
    wCtx.fillStyle = gradY;
    wCtx.fillRect(0, 0, 512, 128);
    wCtx.globalCompositeOperation = 'source-over';

    const washTex = new THREE.CanvasTexture(washCanvas);
    washTex.colorSpace = THREE.SRGBColorSpace;

    const wallWashStrip = new THREE.Mesh(
        new THREE.PlaneGeometry(4.76, 0.95),
        new THREE.MeshBasicMaterial({
            map: washTex,
            transparent: true,
            depthWrite: false,
        })
    );
    wallWashStrip.rotation.y = -Math.PI / 2;
    wallWashStrip.position.set(3.485, 2.82, 0.35);
    roomScene.add(wallWashStrip);

    // Luz suave para que as molduras e os desenhos recebam iluminação natural da calha
    const galleryWashLight = new THREE.PointLight(COLORS.galleryLight, 2.2, 8.5, 1.1);
    galleryWashLight.position.set(2.85, 3.05, 0.35);
    roomScene.add(galleryWashLight);

    // Materiais e geometrias partilhados entre os quadros
    const matBoardMaterial = new THREE.MeshStandardMaterial({ color: COLORS.matBoard, roughness: 0.9 });
    const plaqueGeo = new THREE.BoxGeometry(0.86, 0.12, 0.03);
    const plaqueSideMat = new THREE.MeshStandardMaterial({
        color: COLORS.goldFrame,
        metalness: 0.7,
        roughness: 0.3,
    });
    const frameMaterialCache = new Map();

    const interactiveObjects = [];
    const galleryGroups = [];

    GALLERY_ART_CONFIGS.forEach((cfg, idx) => {
        if (!frameMaterialCache.has(cfg.frameColor)) {
            frameMaterialCache.set(
                cfg.frameColor,
                new THREE.MeshStandardMaterial({ color: cfg.frameColor, roughness: 0.6 })
            );
        }

        const frameGroup = new THREE.Group();
        frameGroup.position.set(3.41, 1.98, cfg.z);
        frameGroup.rotation.y = -Math.PI / 2;
        frameGroup.userData.baseX = 3.41;

        const outerFrame = new THREE.Mesh(
            new THREE.BoxGeometry(cfg.frameW, cfg.frameH, 0.08),
            frameMaterialCache.get(cfg.frameColor)
        );
        frameGroup.add(outerFrame);

        const matBoard = new THREE.Mesh(
            new THREE.BoxGeometry(cfg.frameW - 0.14, cfg.frameH - 0.14, 0.09),
            matBoardMaterial
        );
        frameGroup.add(matBoard);

        const artTex = createGalleryArtworkTexture(cfg.url, cfg.isPortrait);
        const artPlane = new THREE.Mesh(
            new THREE.PlaneGeometry(cfg.frameW - 0.28, cfg.frameH - 0.28),
            new THREE.MeshStandardMaterial({
                map: artTex,
                roughness: 0.72,
                metalness: 0.05,
            })
        );
        artPlane.position.z = 0.048;
        frameGroup.add(artPlane);

        const artData = HOUSE_3_ARTWORKS[idx];
        const plaqueFrontMat = new THREE.MeshStandardMaterial({
            map: createPlaqueTexture(artData.title),
            metalness: 0.45,
            roughness: 0.35,
        });

        const plaque = new THREE.Mesh(
            plaqueGeo,
            [plaqueSideMat, plaqueSideMat, plaqueSideMat, plaqueSideMat, plaqueFrontMat, plaqueSideMat]
        );
        plaque.position.set(0, -(cfg.frameH / 2) - 0.11, 0.02);
        frameGroup.add(plaque);

        const focusPos = new THREE.Vector3(1.55, 1.98, cfg.z + 0.36);
        const lookAtPos = new THREE.Vector3(3.41, 1.98, cfg.z + 0.36);

        frameGroup.traverse((child) => {
            if (child.isMesh) {
                child.userData.project = artData;
                child.userData.parentGroup = frameGroup;
                child.userData.focusPos = focusPos;
                child.userData.lookAtPos = lookAtPos;
                interactiveObjects.push(child);
            }
        });

        roomScene.add(frameGroup);
        galleryGroups.push(frameGroup);
    });

    function updateInterior(elapsedTime, delta, hoveredProjectGroup = null, isDoorHovered = false) {
        const hoverFactor = 1 - Math.exp(-10 * delta);

        for (let i = 0; i < galleryGroups.length; i++) {
            const grp = galleryGroups[i];
            const targetS = grp === hoveredProjectGroup ? ANIM_CONFIG.hoverScale : 1.0;
            if (Math.abs(grp.scale.x - targetS) > 0.0005) {
                const nextS = THREE.MathUtils.lerp(grp.scale.x, targetS, hoverFactor);
                grp.scale.set(nextS, nextS, nextS);
                grp.position.x = grp.userData.baseX - (nextS - 1.0) * 0.45;
            }
        }

        const targetDoorAngle = isDoorHovered ? ANIM_CONFIG.doorOpenAngle : 0;
        if (Math.abs(doorPivot.rotation.y - targetDoorAngle) > 0.0005) {
            doorPivot.rotation.y = THREE.MathUtils.lerp(doorPivot.rotation.y, targetDoorAngle, hoverFactor);
        }
    }

    return {
        scene: roomScene,
        views: CAMERA_VIEWS,
        monitorFocus: MONITOR_FOCUS,
        paintFocus: PAINT_FOCUS,
        monitorMeshes,
        paintCanvasMeshes,
        doorHitMeshes,
        doorRingMat,
        interactiveObjects,
        mixerControls: [],
        mixerFaders: [],
        mixerBodyMeshes: [],
        update: updateInterior,
    };
}