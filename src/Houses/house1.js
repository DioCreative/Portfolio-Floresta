import * as THREE from 'three';
import { createBaseCabinRoom } from '../cabinBase.js';

// Variáveis globais =====================================================================
const ROOM_CONFIG = {
    wallColor: 0x8c684e,
    floorColor: 0xa17c5e,
    ceilingColor: 0x70523c,
    trimColor: 0x523928,
    signText: 'CASINHA 01 · DEV STUDIO',
    signBorder: '#d97706',
    lampColor: 0xffb347,
};

const COLORS = {
    rugOuter: 0x264653,
    rugInner: 0x2a9d8f,
    bezel: 0x182026,
    screenGlow: 0x22c55e,
    deskWood: 0x3b2c20,
    shelfWood: 0x4a3423,
    bracketMetal: 0x1e293b,
    shelfLight: 0xffd8a8,
    espCore: 0x38bdf8,
    espEmissive: 0x0284c7,
    espWire: 0x7dd3fc,
    kingGold: 0xfbbf24,
    kingCrown: 0xfef08a,
    questCrystal: 0x34d399,
    questEmissive: 0x059669,
};

const ANIM_CONFIG = {
    screenUpdateInterval: 0.042, // ~24 FPS para a chuva Matrix
    hoverScale: 1.09,
    doorOpenAngle: 0.52,
};

const CAMERA_VIEWS = {
    CENTER: {
        camPos: new THREE.Vector3(0, 1.85, 0.45),
        lookAt: new THREE.Vector3(0, 1.85, -3.2),
        leftLabel: '◀ Monitor',
        rightLabel: 'Prateleira ▶',
        hint: 'Clica na porta para sair ou usa os botões laterais para explorar',
    },
    LEFT: {
        camPos: new THREE.Vector3(-0.2, 1.95, 0.45),
        lookAt: new THREE.Vector3(-3.4, 1.95, 0.45),
        leftLabel: null,
        rightLabel: 'Porta ▶',
        hint: 'README.md — clica no monitor para dar zoom ou vira à direita',
    },
    RIGHT: {
        camPos: new THREE.Vector3(-0.35, 1.88, 0.45),
        lookAt: new THREE.Vector3(3.3, 1.82, 0.45),
        leftLabel: '◀ Porta',
        rightLabel: null,
        hint: 'Clica num projeto da prateleira para ver os detalhes',
    },
};

const MONITOR_FOCUS = {
    camPos: new THREE.Vector3(-1.38, 1.98, 0.45),
    lookAt: new THREE.Vector3(-3.38, 1.98, 0.45),
};

const HOUSE_1_PROJECTS = [
    {
        id: 'esp-mod',
        tag: 'Modding',
        title: 'ESP mod',
        role: 'Desenvolvedor do plugin (2026)',
        desc: 'Mod desenvolvido para Minecraft focado em visualização espacial e deteção de entidades em tempo real no cliente, explorando pipelines de renderização e overlays.',
        tech: ['Java', 'Minecraft Modding', 'Renderização 3D'],
        link: '',
    },
    {
        id: 'chess-website',
        tag: 'Aplicação Web',
        title: 'Chess Website',
        role: 'Criador da plataforma (2026)',
        desc: 'Plataforma web interativa para gestão e acompanhamento de torneios de xadrez, com sistema de rondas, classificação automática e critérios de desempate.',
        tech: ['HTML/CSS', 'JavaScript', 'Algoritmos de Torneio'],
        links: [
            { label: 'Abrir Página ↗', url: 'https://diocreative.github.io/Chess-Tournament/' },
            { label: 'Repositório GitHub ↗', url: 'https://github.com/DioCreative/Chess-Tournament' },
        ],
    },
    {
        id: 'smp-quests',
        tag: 'Modding',
        title: 'SMP Quests',
        role: 'Criador do plugin (2026)',
        desc: 'Plugin personalizado para servidor multiplayer que implementa um sistema de missões narrativas, progresso persistente dos jogadores e recompensas.',
        tech: ['Java', 'Paper/Spigot API', 'Game Design'],
        links: [
            { label: 'Abrir Página ↗', url: 'https://diocreative.github.io/SMP-Puzzles/' },
            { label: 'Repositório GitHub ↗', url: 'https://github.com/DioCreative/SMP-Puzzles' },
        ],
    },
    {
        id: 'portfolio-floresta',
        tag: 'Computação Gráfica · WebGL',
        title: 'Portefólio Floresta 3D',
        role: 'Conceção, código 3D e áudio (2026)',
        desc: 'Mundo interativo em tempo real construído em Three.js e Web Audio API, onde um trilho na floresta liga três espaços temáticos (código, engenharia de som e arte).',
        tech: ['Three.js', 'WebGL', 'Web Audio API', 'JavaScript'],
        links: [
            { label: 'Repositório GitHub ↗', url: 'https://github.com/DioCreative/portfolio-floresta' },
        ],
    },
];
// =======================================================================================

function createCodeScreenTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 450;
    const ctx = canvas.getContext('2d');

    const rainAreaWidth = 215;
    const panelX = rainAreaWidth;
    const panelW = canvas.width - panelX;
    const fontSize = 14;
    const rainCols = Math.floor((rainAreaWidth - 16) / fontSize);
    const drops = Array.from({ length: rainCols }, () => Math.floor(Math.random() * 30));
    const glyphs = '01{}[]()<>=+-*/;:#&|!λΔΣ';

    const mdLines = [
        '# Casinha 01 — Engenharia & Código',
        '',
        'Bem-vindo à oficina técnica da floresta.',
        'Este espaço representa a minha vertente lógica,',
        'de programação e resolução de problemas.',
        '',
        '## O que podes encontrar aqui:',
        'Vira a câmara para a prateleira à direita (▶)',
        'e clica nos objetos para explorar cada projeto:',
        '',
        '- **ESP mod**: visualização espacial e em tempo',
        '  real para Minecraft.',
        '- **Chess Website**: plataforma web para gestão',
        '  de torneios de xadrez e emparelhamentos.',
        '- **SMP Quests**: plugin de servidor de',
        '  Minecraft com sistema de missões narrativas',
        '  e progresso.',
        '',
        '> Dica: clica na porta redonda para voltar ao trilho.',
    ];

    // Pré-renderiza o painel estático de Markdown uma única vez
    const staticPanel = document.createElement('canvas');
    staticPanel.width = panelW;
    staticPanel.height = canvas.height - 30;
    const sCtx = staticPanel.getContext('2d');

    sCtx.fillStyle = '#08150f';
    sCtx.fillRect(0, 0, panelW, staticPanel.height);
    sCtx.strokeStyle = 'rgba(74, 222, 128, 0.28)';
    sCtx.strokeRect(0.5, 0.5, panelW - 1, staticPanel.height - 1);

    mdLines.forEach((line, idx) => {
        const ly = 26 + idx * 21;
        if (line.startsWith('# ')) {
            sCtx.font = 'bold 18px monospace';
            sCtx.fillStyle = '#6ee7b7';
        } else if (line.startsWith('## ')) {
            sCtx.font = 'bold 15px monospace';
            sCtx.fillStyle = '#38bdf8';
        } else if (line.startsWith('- ')) {
            sCtx.font = '14px monospace';
            sCtx.fillStyle = '#86efac';
        } else if (line.startsWith('> ')) {
            sCtx.font = 'italic 13px monospace';
            sCtx.fillStyle = '#fde047';
        } else {
            sCtx.font = '14px monospace';
            sCtx.fillStyle = '#d1fae5';
        }
        sCtx.fillText(line, 18, ly);
    });

    // Barra superior estática
    ctx.fillStyle = '#06100b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0d261a';
    ctx.fillRect(0, 0, canvas.width, 30);
    ctx.fillStyle = '#4ade80';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('● ● ●   dio@floresta:~/casinha-01/README.md', 14, 20);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    let lastDraw = 0;

    function update(elapsedTime) {
        if (elapsedTime - lastDraw < ANIM_CONFIG.screenUpdateInterval) return;
        lastDraw = elapsedTime;

        // 1. Apenas a coluna esquerda da chuva Matrix é limpa e redesenhada
        ctx.fillStyle = 'rgba(6, 16, 11, 0.28)';
        ctx.fillRect(0, 30, rainAreaWidth, canvas.height - 30);

        ctx.font = `${fontSize}px monospace`;
        for (let i = 0; i < drops.length; i++) {
            const char = glyphs[Math.floor(Math.random() * glyphs.length)];
            const x = 10 + i * fontSize;
            const y = 44 + drops[i] * fontSize;

            ctx.fillStyle = Math.random() > 0.82 ? '#bbf7d0' : '#22c55e';
            ctx.fillText(char, x, y);

            if (y > canvas.height && Math.random() > 0.96) drops[i] = 0;
            drops[i]++;
        }

        // 2. Copia instantaneamente o painel pré-renderizado e desenha apenas o cursor
        ctx.drawImage(staticPanel, panelX, 30);

        if (Math.floor(elapsedTime * 2.5) % 2 === 0) {
            ctx.fillStyle = '#4ade80';
            ctx.fillRect(panelX + 18, 56 + mdLines.length * 21 - 10, 9, 15);
        }

        texture.needsUpdate = true;
    }

    update(1);
    return { texture, update };
}

function createPortfolioBadgeTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#14532d';
    ctx.fillRect(0, 0, 128, 128);

    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 10;
    ctx.strokeRect(8, 8, 112, 112);

    ctx.fillStyle = '#fef3c7';
    ctx.font = 'bold 82px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('P', 64, 68);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

export function buildHouse1Interior() {
    const { roomScene, doorPivot, doorHitMeshes, doorRingMat } = createBaseCabinRoom(ROOM_CONFIG);

    const rugOuter = new THREE.Mesh(
        new THREE.CircleGeometry(1.55, 32),
        new THREE.MeshStandardMaterial({ color: COLORS.rugOuter, roughness: 0.95 })
    );
    rugOuter.rotation.x = -Math.PI / 2;
    rugOuter.position.set(0, 0.008, 0.35);

    const rugInner = new THREE.Mesh(
        new THREE.CircleGeometry(1.32, 32),
        new THREE.MeshStandardMaterial({ color: COLORS.rugInner, roughness: 0.95 })
    );
    rugInner.rotation.x = -Math.PI / 2;
    rugInner.position.set(0, 0.012, 0.35);
    roomScene.add(rugOuter, rugInner);

    // Parede Esquerda: Monitor
    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(-3.38, 1.98, 0.45);
    monitorGroup.rotation.y = Math.PI / 2;
    roomScene.add(monitorGroup);

    const bezel = new THREE.Mesh(
        new THREE.BoxGeometry(3.85, 2.25, 0.14),
        new THREE.MeshStandardMaterial({ color: COLORS.bezel, roughness: 0.4, metalness: 0.3 })
    );
    monitorGroup.add(bezel);

    const codeScreen = createCodeScreenTexture();
    const screenMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(3.62, 2.04),
        new THREE.MeshBasicMaterial({ map: codeScreen.texture })
    );
    screenMesh.position.z = 0.075;
    monitorGroup.add(screenMesh);

    const screenGlow = new THREE.PointLight(COLORS.screenGlow, 1.0, 4.5);
    screenGlow.position.set(-2.6, 1.98, 0.45);
    roomScene.add(screenGlow);

    const consoleDesk = new THREE.Mesh(
        new THREE.BoxGeometry(1.05, 0.14, 3.9),
        new THREE.MeshStandardMaterial({ color: COLORS.deskWood, roughness: 0.75 })
    );
    consoleDesk.position.set(-2.98, 0.65, 0.45);
    roomScene.add(consoleDesk);

    const keyboard = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.04, 0.85),
        new THREE.MeshStandardMaterial({ color: COLORS.bracketMetal, roughness: 0.5 })
    );
    keyboard.position.set(-2.82, 0.74, 0.35);

    const keyGlow = new THREE.Mesh(
        new THREE.BoxGeometry(0.26, 0.01, 0.78),
        new THREE.MeshBasicMaterial({ color: 0x32543F })
    );
    keyGlow.position.set(-2.82, 0.762, 0.35);

    const mousepad = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, 0.01, 0.36),
        new THREE.MeshStandardMaterial({ color: 0x0f172a })
    );
    mousepad.position.set(-2.82, 0.725, 1.05);

    const mouseProp = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.05, 0.09),
        new THREE.MeshStandardMaterial({ color: COLORS.espCore })
    );
    mouseProp.position.set(-2.82, 0.75, 1.05);

    const mug = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.075, 0.16, 12),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc })
    );
    mug.position.set(-2.78, 0.80, -0.45);
    roomScene.add(keyboard, keyGlow, mousepad, mouseProp, mug);

    // Parede Direita: Prateleira com Projetos
    const shelfWoodMat = new THREE.MeshStandardMaterial({ color: COLORS.shelfWood, roughness: 0.65 });
    const bracketMat = new THREE.MeshStandardMaterial({ color: COLORS.bracketMetal, metalness: 0.5, roughness: 0.4 });
    const bracketGeo = new THREE.BoxGeometry(0.55, 0.24, 0.08);

    const mainShelf = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.12, 4.1), shelfWoodMat);
    mainShelf.position.set(3.12, 1.42, 0.45);
    roomScene.add(mainShelf);

    [-1.1, 0.45, 2.0].forEach((zPos) => {
        const bracket = new THREE.Mesh(bracketGeo, bracketMat);
        bracket.position.set(3.22, 1.24, zPos);
        roomScene.add(bracket);
    });

    const topShelf = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.10, 3.2), shelfWoodMat);
    topShelf.position.set(3.22, 2.68, 0.45);
    roomScene.add(topShelf);

    [0x38bdf8, 0xfbbf24, 0x34d399, 0xf87171, 0xa78bfa].forEach((col, i) => {
        const book = new THREE.Mesh(
            new THREE.BoxGeometry(0.32, 0.34 + (i % 2) * 0.06, 0.09),
            new THREE.MeshStandardMaterial({ color: col, roughness: 0.7 })
        );
        book.position.set(3.22, 2.9, -0.6 + i * 0.13);
        roomScene.add(book);
    });

    const pot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.13, 0.10, 0.18, 10),
        new THREE.MeshStandardMaterial({ color: 0xc05621 })
    );
    pot.position.set(3.22, 2.82, 1.45);

    const plantLeaf = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.18, 0),
        new THREE.MeshStandardMaterial({ color: COLORS.questCrystal, flatShading: true })
    );
    plantLeaf.position.set(3.22, 3.0, 1.45);
    roomScene.add(pot, plantLeaf);

    const shelfLight = new THREE.PointLight(COLORS.shelfLight, 1.0, 5.5);
    shelfLight.position.set(2.3, 2.45, 0.45);
    roomScene.add(shelfLight);

    // 3 Projetos Interativos
    const interactiveObjects = [];
    const animatedProps = [];

    // Projeto 1 - ESP Mod (prateleira de baixo)
    const espGroup = new THREE.Group();
    espGroup.position.set(3.08, 1.88, -0.95);

    const espCore = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.14, 0),
        new THREE.MeshStandardMaterial({
            color: COLORS.espCore,
            emissive: COLORS.espEmissive,
            emissiveIntensity: 0.8,
            flatShading: true,
        })
    );
    const espWire = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.56, 0.56),
        new THREE.MeshBasicMaterial({ color: COLORS.espWire, wireframe: true })
    );
    const espScanRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.014, 6, 20),
        new THREE.MeshBasicMaterial({ color: COLORS.espWire })
    );
    espScanRing.rotation.x = Math.PI / 2.5;

    const cornerGeo = new THREE.BoxGeometry(0.11, 0.03, 0.03);
    const cornerMat = new THREE.MeshStandardMaterial({
        color: COLORS.espWire,
        emissive: COLORS.espEmissive,
        emissiveIntensity: 0.5,
    });
    const span = 0.27;
    [
        [-1, 1, 1], [1, 1, 1], [-1, -1, 1], [1, -1, 1],
        [-1, 1, -1], [1, 1, -1], [-1, -1, -1], [1, -1, -1],
    ].forEach(([sx, sy, sz]) => {
        const c = new THREE.Mesh(cornerGeo, cornerMat);
        c.position.set(sx * span, sy * span, sz * span);
        c.scale.x = -sx;
        espGroup.add(c);
    });

    espGroup.add(espCore, espWire, espScanRing);
    roomScene.add(espGroup);
    animatedProps.push({ mesh: espGroup, baseY: 1.88, speed: 1.4 });

    // Projeto 2 - Chess Website (prateleira do meio)
    const chessGroup = new THREE.Group();
    chessGroup.position.set(3.08, 1.52, 0.45);

    const board = new THREE.Mesh(
        new THREE.BoxGeometry(0.72, 0.07, 0.88),
        new THREE.MeshStandardMaterial({ color: COLORS.bracketMetal, roughness: 0.5 })
    );
    const boardInner = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 0.08, 0.74),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
    );
    const kingPlinth = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.18, 0.05, 12),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.4, roughness: 0.4 })
    );
    kingPlinth.position.y = 0.06;

    const kingBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.135, 0.30, 12),
        new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.55, roughness: 0.28 })
    );
    kingBase.position.y = 0.22;

    const kingCollar = new THREE.Mesh(
        new THREE.TorusGeometry(0.09, 0.02, 8, 16),
        new THREE.MeshStandardMaterial({ color: 0xfef08a, metalness: 0.6, roughness: 0.25 })
    );
    kingCollar.rotation.x = Math.PI / 2;
    kingCollar.position.y = 0.37;

    const kingCrown = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.075, 0.12, 8),
        new THREE.MeshStandardMaterial({
            color: COLORS.kingCrown,
            emissive: 0xd97706,
            emissiveIntensity: 0.45,
            flatShading: true,
        })
    );
    kingCrown.position.y = 0.45;

    const kingCrossV = new THREE.Mesh(
        new THREE.BoxGeometry(0.03, 0.11, 0.03),
        new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xd97706, emissiveIntensity: 0.5 })
    );
    kingCrossV.position.y = 0.60;

    const kingCrossH = new THREE.Mesh(
        new THREE.BoxGeometry(0.028, 0.028, 0.085),
        new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xd97706, emissiveIntensity: 0.5 })
    );
    kingCrossH.position.y = 0.61;

    chessGroup.add(board, boardInner, kingPlinth, kingBase, kingCollar, kingCrown, kingCrossV, kingCrossH);
    roomScene.add(chessGroup);
    animatedProps.push({ mesh: kingCrown, baseY: 0.45, speed: 2.0 });

    // Projeto 3 - SMP Quests (prateleira do meio)
    const questGroup = new THREE.Group();
    questGroup.position.set(3.08, 1.52, 1.85);

    const pedestal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.28, 0.12, 12),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 })
    );
    const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.20, 0),
        new THREE.MeshStandardMaterial({
            color: COLORS.questCrystal,
            emissive: COLORS.questEmissive,
            emissiveIntensity: 0.7,
            flatShading: true,
        })
    );
    crystal.position.y = 0.44;

    const questOrbit = new THREE.Mesh(
        new THREE.TorusGeometry(0.30, 0.015, 8, 24),
        new THREE.MeshStandardMaterial({
            color: 0x6ee7b7,
            emissive: 0x059669,
            emissiveIntensity: 0.4,
        })
    );
    questOrbit.position.y = 0.44;
    questOrbit.rotation.set(0.65, 0.25, 0);

    questGroup.add(pedestal, crystal, questOrbit);
    roomScene.add(questGroup);
    animatedProps.push({ mesh: crystal, baseY: 0.44, speed: 1.7 });

    // Projeto 4 - Portefólio Floresta (prateleira de cima)
    const portfolioGroup = new THREE.Group();
    portfolioGroup.position.set(3.16, 2.73, 0.45);

    const treeBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.26, 0.07, 12),
        new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.9 })
    );
    treeBase.position.y = 0.035;

    const miniTrunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.075, 0.30, 7),
        new THREE.MeshStandardMaterial({ color: 0x5a4232, roughness: 0.9 })
    );
    miniTrunk.position.y = 0.21;

    const miniCrownBottom = new THREE.Mesh(
        new THREE.ConeGeometry(0.23, 0.32, 7),
        new THREE.MeshStandardMaterial({ color: 0x15803d, flatShading: true })
    );
    miniCrownBottom.position.y = 0.42;

    const miniCrownTop = new THREE.Mesh(
        new THREE.ConeGeometry(0.17, 0.26, 7),
        new THREE.MeshStandardMaterial({ color: 0x22c55e, flatShading: true })
    );
    miniCrownTop.position.y = 0.60;

    const pBadge = new THREE.Mesh(
        new THREE.BoxGeometry(0.03, 0.18, 0.18),
        new THREE.MeshStandardMaterial({ map: createPortfolioBadgeTexture(), roughness: 0.4 })
    );
    pBadge.position.set(-0.22, 0.35, 0);

    portfolioGroup.add(treeBase, miniTrunk, miniCrownBottom, miniCrownTop, pBadge);
    roomScene.add(portfolioGroup);

    const propGroups = [espGroup, chessGroup, questGroup, portfolioGroup];
    propGroups.forEach((grp, idx) => {
        const project = HOUSE_1_PROJECTS[idx];
        const isUpperShelf = grp.position.y > 2.2;
        const focusY = isUpperShelf ? 2.85 : 1.92;
        const lookY = isUpperShelf ? 3.02 : 1.82;

        const focusPos = new THREE.Vector3(1.15, focusY, grp.position.z + 0.35);
        const lookAtPos = new THREE.Vector3(3.15, lookY, grp.position.z + 0.35);

        grp.traverse((child) => {
            if (child.isMesh) {
                child.userData.project = project;
                child.userData.parentGroup = grp;
                child.userData.focusPos = focusPos;
                child.userData.lookAtPos = lookAtPos;
                interactiveObjects.push(child);
            }
        });
    });

    function updateInterior(elapsedTime, delta, hoveredProjectGroup = null, isDoorHovered = false) {
        codeScreen.update(elapsedTime);

        const hoverFactor = 1 - Math.exp(-10 * delta);

        for (let i = 0; i < animatedProps.length; i++) {
            const item = animatedProps[i];
            item.mesh.rotation.y = elapsedTime * 0.75 + i;
            item.mesh.position.y = item.baseY + Math.sin(elapsedTime * item.speed + i) * 0.035;
        }

        for (let i = 0; i < propGroups.length; i++) {
            const grp = propGroups[i];
            const targetS = grp === hoveredProjectGroup ? ANIM_CONFIG.hoverScale : 1.0;
            if (Math.abs(grp.scale.x - targetS) > 0.0005) {
                const nextS = THREE.MathUtils.lerp(grp.scale.x, targetS, hoverFactor);
                grp.scale.set(nextS, nextS, nextS);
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
        monitorMeshes: [screenMesh, bezel],
        doorHitMeshes,
        doorRingMat,
        interactiveObjects,
        mixerControls: [],
        mixerFaders: [],
        mixerBodyMeshes: [],
        update: updateInterior,
    };
}