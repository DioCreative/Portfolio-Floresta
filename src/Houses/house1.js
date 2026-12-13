import * as THREE from 'three';
import { createBaseCabinRoom } from '../cabinBase.js';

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
            { label: 'Repositório GitHub ↗', url: 'https://github.com/DioCreative/SMP-Puzzles' },
        ],
    },
];

function createCodeScreenTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 450;
    const ctx = canvas.getContext('2d');

    const rainAreaWidth = 215;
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

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    let lastDraw = 0;

    function update(elapsedTime) {
        if (elapsedTime - lastDraw < 0.042) return;
        lastDraw = elapsedTime;

        ctx.fillStyle = 'rgba(6, 16, 11, 0.28)';
        ctx.fillRect(0, 0, rainAreaWidth, canvas.height);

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

        const panelX = rainAreaWidth;
        const panelW = canvas.width - panelX;

        ctx.fillStyle = '#08150f';
        ctx.fillRect(panelX, 30, panelW, canvas.height - 30);

        ctx.strokeStyle = 'rgba(74, 222, 128, 0.28)';
        ctx.strokeRect(panelX + 0.5, 30.5, panelW - 1, canvas.height - 31);

        ctx.fillStyle = '#0d261a';
        ctx.fillRect(0, 0, canvas.width, 30);
        ctx.fillStyle = '#4ade80';
        ctx.font = 'bold 13px monospace';
        ctx.fillText('● ● ●   dio@floresta:~/casinha-01/README.md', 14, 20);

        mdLines.forEach((line, idx) => {
            const ly = 56 + idx * 21;
            if (line.startsWith('# ')) {
                ctx.font = 'bold 18px monospace';
                ctx.fillStyle = '#6ee7b7';
            } else if (line.startsWith('## ')) {
                ctx.font = 'bold 15px monospace';
                ctx.fillStyle = '#38bdf8';
            } else if (line.startsWith('- ')) {
                ctx.font = '14px monospace';
                ctx.fillStyle = '#86efac';
            } else if (line.startsWith('> ')) {
                ctx.font = 'italic 13px monospace';
                ctx.fillStyle = '#fde047';
            } else {
                ctx.font = '14px monospace';
                ctx.fillStyle = '#d1fae5';
            }
            ctx.fillText(line, panelX + 18, ly);
        });

        if (Math.floor(elapsedTime * 2.5) % 2 === 0) {
            ctx.fillStyle = '#4ade80';
            ctx.fillRect(panelX + 18, 56 + mdLines.length * 21 - 10, 9, 15);
        }

        texture.needsUpdate = true;
    }

    ctx.fillStyle = '#06100b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    update(1);

    return { texture, update };
}

export function buildHouse1Interior() {
    const { roomScene, doorPivot, doorHitMeshes, doorRingMat } = createBaseCabinRoom({
        wallColor: 0x8c684e,
        floorColor: 0xa17c5e,
        ceilingColor: 0x70523c,
        trimColor: 0x523928,
        signText: 'CASINHA 01 · DEV STUDIO',
        signBorder: '#d97706',
        lampColor: 0xffb347,
    });

    const rugOuter = new THREE.Mesh(
        new THREE.CircleGeometry(1.55, 32),
        new THREE.MeshStandardMaterial({ color: 0x264653, roughness: 0.95 })
    );
    rugOuter.rotation.x = -Math.PI / 2;
    rugOuter.position.set(0, 0.008, 0.35);
    const rugInner = new THREE.Mesh(
        new THREE.CircleGeometry(1.32, 32),
        new THREE.MeshStandardMaterial({ color: 0x2a9d8f, roughness: 0.95 })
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
        new THREE.MeshStandardMaterial({ color: 0x182026, roughness: 0.4, metalness: 0.3 })
    );
    monitorGroup.add(bezel);

    const codeScreen = createCodeScreenTexture();
    const screenMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(3.62, 2.04),
        new THREE.MeshBasicMaterial({ map: codeScreen.texture })
    );
    screenMesh.position.z = 0.075;
    monitorGroup.add(screenMesh);

    const screenGlow = new THREE.PointLight(0x22c55e, 1.0, 4.5);
    screenGlow.position.set(-2.6, 1.98, 0.45);
    roomScene.add(screenGlow);

    const consoleDesk = new THREE.Mesh(
        new THREE.BoxGeometry(1.05, 0.14, 3.9),
        new THREE.MeshStandardMaterial({ color: 0x3b2c20, roughness: 0.75 })
    );
    consoleDesk.position.set(-2.98, 0.65, 0.45);
    roomScene.add(consoleDesk);

    const keyboard = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.04, 0.85),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
    );
    keyboard.position.set(-2.82, 0.74, 0.35);
    const keyGlow = new THREE.Mesh(
        new THREE.BoxGeometry(0.26, 0.01, 0.78),
        new THREE.MeshBasicMaterial({ color: 0x4ade80 })
    );
    keyGlow.position.set(-2.82, 0.762, 0.35);
    const mousepad = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.01, 0.36), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
    mousepad.position.set(-2.82, 0.725, 1.05);
    const mouseProp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 0.09), new THREE.MeshStandardMaterial({ color: 0x38bdf8 }));
    mouseProp.position.set(-2.82, 0.75, 1.05);
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.075, 0.16, 12), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
    mug.position.set(-2.78, 0.80, -0.45);
    roomScene.add(keyboard, keyGlow, mousepad, mouseProp, mug);

    // Parede Direita: Prateleira com Projetos
    const shelfWoodMat = new THREE.MeshStandardMaterial({ color: 0x4a3423, roughness: 0.65 });
    const bracketMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.4 });

    const mainShelf = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.12, 4.1), shelfWoodMat);
    mainShelf.position.set(3.12, 1.42, 0.45);
    roomScene.add(mainShelf);

    [-1.1, 0.45, 2.0].forEach((zPos) => {
        const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.24, 0.08), bracketMat);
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

    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.10, 0.18, 10), new THREE.MeshStandardMaterial({ color: 0xc05621 }));
    pot.position.set(3.22, 2.82, 1.45);
    const plantLeaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), new THREE.MeshStandardMaterial({ color: 0x34d399, flatShading: true }));
    plantLeaf.position.set(3.22, 3.0, 1.45);
    roomScene.add(pot, plantLeaf);

    const shelfLight = new THREE.PointLight(0xffd8a8, 1.0, 5.5);
    shelfLight.position.set(2.3, 2.45, 0.45);
    roomScene.add(shelfLight);

    const interactiveObjects = [];
    const animatedProps = [];

    const espGroup = new THREE.Group();
    espGroup.position.set(3.08, 1.88, -0.95);
    const espCore = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.36, 0.36),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.65, flatShading: true })
    );
    const espWire = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.58, 0.58), new THREE.MeshBasicMaterial({ color: 0x7dd3fc, wireframe: true }));
    espGroup.add(espCore, espWire);
    roomScene.add(espGroup);
    animatedProps.push({ mesh: espGroup, baseY: 1.88, speed: 1.4 });

    const chessGroup = new THREE.Group();
    chessGroup.position.set(3.08, 1.52, 0.45);
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.07, 0.85), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
    const boardInner = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.08, 0.72), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
    const kingBase = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 0.38, 12), new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.4, roughness: 0.3 }));
    kingBase.position.y = 0.22;
    const kingCrown = new THREE.Mesh(new THREE.OctahedronGeometry(0.10, 0), new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xd97706, emissiveIntensity: 0.45 }));
    kingCrown.position.y = 0.48;
    chessGroup.add(board, boardInner, kingBase, kingCrown);
    roomScene.add(chessGroup);
    animatedProps.push({ mesh: kingCrown, baseY: 0.48, speed: 2.0 });

    const questGroup = new THREE.Group();
    questGroup.position.set(3.08, 1.52, 1.85);
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 0.12, 12), new THREE.MeshStandardMaterial({ color: 0x334155 }));
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.25, 0), new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x059669, emissiveIntensity: 0.7, flatShading: true }));
    crystal.position.y = 0.46;
    questGroup.add(pedestal, crystal);
    roomScene.add(questGroup);
    animatedProps.push({ mesh: crystal, baseY: 0.46, speed: 1.7 });

    const propGroups = [espGroup, chessGroup, questGroup];
    propGroups.forEach((grp, idx) => {
        const project = HOUSE_1_PROJECTS[idx];
        grp.traverse((child) => {
            if (child.isMesh) {
                child.userData.project = project;
                child.userData.parentGroup = grp;
                child.userData.focusPos = new THREE.Vector3(1.15, 1.92, grp.position.z + 0.35);
                child.userData.lookAtPos = new THREE.Vector3(3.15, 1.82, grp.position.z + 0.35);
                interactiveObjects.push(child);
            }
        });
    });

    const views = {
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

    function updateInterior(elapsedTime, delta, hoveredProjectGroup = null, isDoorHovered = false) {
        codeScreen.update(elapsedTime);
        animatedProps.forEach((item, i) => {
            item.mesh.rotation.y = elapsedTime * 0.75 + i;
            item.mesh.position.y = item.baseY + Math.sin(elapsedTime * item.speed + i) * 0.035;
        });

        propGroups.forEach((grp) => {
            const targetS = grp === hoveredProjectGroup ? 1.09 : 1.0;
            grp.scale.lerp(new THREE.Vector3(targetS, targetS, targetS), 0.15);
        });

        const targetDoorAngle = isDoorHovered ? 0.52 : 0;
        doorPivot.rotation.y = THREE.MathUtils.lerp(doorPivot.rotation.y, targetDoorAngle, 1 - Math.exp(-10 * delta));
    }

    return {
        scene: roomScene,
        views,
        monitorFocus: {
            camPos: new THREE.Vector3(-1.38, 1.98, 0.45),
            lookAt: new THREE.Vector3(-3.38, 1.98, 0.45),
        },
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