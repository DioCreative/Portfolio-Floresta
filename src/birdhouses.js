import * as THREE from 'three';
import { buildHouse1Interior } from './Houses/house1.js';
import { buildHouse2Interior } from './Houses/house2.js';
import { buildHouse3Interior } from './Houses/house3.js';

// Variáveis globais =====================================================================
const COLORS = {
    postWood: 0x4a3525,
    holeRing: 0x5a3e28,
    holeReady: 0xffd180,
    holeLocked: 0x1a1410,
    warmLight: 0xffb74d,
    emblemBase: 0x334155,
    emblem1Core: 0x38bdf8,
    emblem1Emissive: 0x0284c7,
    emblem1Wire: 0x7dd3fc,
    emblem2Note: 0xf59e0b,
    emblem2Emissive: 0xb45309,
    emblem3Palette: 0xd6a874,
    emblem3Brush: 0x4a3222,
};

const PAINT_DOTS_CONFIG = [
    { col: 0xdc2626, x: -0.09, y: 0.23 },
    { col: 0xeab308, x:  0.00, y: 0.26 },
    { col: 0x2563eb, x:  0.09, y: 0.22 },
    { col: 0x16a34a, x:  0.08, y: 0.13 },
];

const HOUSE_CONFIGS = [
    {
        id: 1,
        numberText: '01',
        themeLabel: 'CÓDIGO',
        accentHex: '#38bdf8',
        t: 0.30,
        side: 1,
        name: 'Casinha 01: Engenharia & Código',
        roofColor: 0x2b6cb0,
        wallColor: 0xd6b892,
        ready: true,
    },
    {
        id: 2,
        numberText: '02',
        themeLabel: 'MÚSICA & SOM',
        accentHex: '#fb923c',
        t: 0.58,
        side: -1,
        name: 'Casinha 02: Música & Engenharia de Som',
        roofColor: 0xc05621,
        wallColor: 0xdec49b,
        ready: true,
    },
    {
        id: 3,
        numberText: '03',
        themeLabel: 'ARTE',
        accentHex: '#34d399',
        t: 0.86,
        side: 1,
        name: 'Casinha 03: Arte & Ilustração',
        roofColor: 0x2f855a,
        wallColor: 0xd6b892,
        ready: true,
    },
];
// =======================================================================================

// Geometrias e materiais comuns partilhados entre as 3 casinhas
const SHARED_GEO = (() => {
    const roofGeo = new THREE.ConeGeometry(0.86, 0.65, 4);
    roofGeo.rotateY(Math.PI / 4);

    return {
        post: new THREE.CylinderGeometry(0.11, 0.14, 2.0, 7),
        themeSign: new THREE.BoxGeometry(0.68, 0.20, 0.04),
        cabin: new THREE.BoxGeometry(0.95, 1.05, 0.95),
        numberPlate: new THREE.BoxGeometry(0.32, 0.15, 0.025),
        roof: roofGeo,
        holeRing: new THREE.TorusGeometry(0.2, 0.035, 8, 20),
        holeCircle: new THREE.CircleGeometry(0.19, 20),
        peg: new THREE.CylinderGeometry(0.025, 0.025, 0.28, 6),
        emblemBase: new THREE.CylinderGeometry(0.08, 0.11, 0.06, 10),
        paintDot: new THREE.SphereGeometry(0.026, 8, 8),
    };
})();

const SHARED_MAT = {
    post: new THREE.MeshStandardMaterial({ color: COLORS.postWood, roughness: 0.9 }),
    holeRing: new THREE.MeshStandardMaterial({ color: COLORS.holeRing, roughness: 0.8 }),
    holeReady: new THREE.MeshBasicMaterial({ color: COLORS.holeReady }),
    holeLocked: new THREE.MeshBasicMaterial({ color: COLORS.holeLocked }),
    emblemBase: new THREE.MeshStandardMaterial({ color: COLORS.emblemBase, metalness: 0.6, roughness: 0.4 }),
};

// Placa com o número da casinha (01, 02, 03) para a parede frontal
function createHouseNumberTexture(numStr, accentHex) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#2b1b10';
    ctx.fillRect(0, 0, 256, 128);

    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 10;
    ctx.strokeRect(8, 8, 240, 112);

    ctx.fillStyle = '#fef3c7';
    ctx.font = 'bold 72px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(numStr, 128, 68);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

// Tabuleta de madeira no poste a indicar o tema do interior
function createThemePlaqueTexture(labelStr, accentHex) {
    const canvas = document.createElement('canvas');
    canvas.width = 384;
    canvas.height = 112;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#3b2618';
    ctx.fillRect(0, 0, 384, 112);

    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 7;
    ctx.strokeRect(7, 7, 370, 98);

    ctx.fillStyle = '#fffbeb';
    ctx.font = 'bold 34px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(labelStr, 192, 58);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

// Ícone 3D no topo do telhado que identifica visualmente o que existe dentro da casinha
function createRoofThemeEmblem(houseId) {
    const emblem = new THREE.Group();
    emblem.position.set(0, 1.24, 0);

    const base = new THREE.Mesh(SHARED_GEO.emblemBase, SHARED_MAT.emblemBase);
    emblem.add(base);

    if (houseId === 1) {
        // Casinha 01: Cubo 3D + Wireframe (Programação & Modding)
        const core = new THREE.Mesh(
            new THREE.BoxGeometry(0.18, 0.18, 0.18),
            new THREE.MeshStandardMaterial({
                color: COLORS.emblem1Core,
                emissive: COLORS.emblem1Emissive,
                emissiveIntensity: 0.6,
                flatShading: true,
            })
        );
        core.position.y = 0.18;
        core.rotation.set(0.4, 0.6, 0.2);

        const wire = new THREE.Mesh(
            new THREE.BoxGeometry(0.28, 0.28, 0.28),
            new THREE.MeshBasicMaterial({ color: COLORS.emblem1Wire, wireframe: true })
        );
        wire.position.y = 0.18;
        wire.rotation.set(0.4, 0.6, 0.2);

        emblem.add(core, wire);
    } else if (houseId === 2) {
        // Casinha 02: Nota Musical Dourada (Música & Engenharia de Som)
        const noteMat = new THREE.MeshStandardMaterial({
            color: COLORS.emblem2Note,
            emissive: COLORS.emblem2Emissive,
            emissiveIntensity: 0.45,
            metalness: 0.4,
            roughness: 0.3,
        });

        const head = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), noteMat);
        head.scale.set(1.25, 0.85, 0.8);
        head.rotation.z = 0.35;
        head.position.set(-0.04, 0.11, 0);

        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.30, 8), noteMat);
        stem.position.set(0.045, 0.24, 0);

        const flag = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.045, 0.025), noteMat);
        flag.rotation.z = -0.35;
        flag.position.set(0.095, 0.36, 0);

        emblem.add(head, stem, flag);
    } else if (houseId === 3) {
        // Casinha 03: Paleta de Pintor + Pincel (Arte & Ilustração)
        const palette = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.18, 0.03, 14),
            new THREE.MeshStandardMaterial({ color: COLORS.emblem3Palette, roughness: 0.75 })
        );
        palette.scale.set(1.2, 1, 0.9);
        palette.rotation.x = Math.PI / 2.4;
        palette.position.set(0, 0.18, 0);
        emblem.add(palette);

        PAINT_DOTS_CONFIG.forEach((d) => {
            const dot = new THREE.Mesh(
                SHARED_GEO.paintDot,
                new THREE.MeshStandardMaterial({ color: d.col, roughness: 0.4 })
            );
            dot.position.set(d.x, d.y, 0.03);
            emblem.add(dot);
        });

        const brush = new THREE.Mesh(
            new THREE.CylinderGeometry(0.01, 0.016, 0.36, 6),
            new THREE.MeshStandardMaterial({ color: COLORS.emblem3Brush })
        );
        brush.rotation.z = -0.55;
        brush.position.set(0.03, 0.20, 0.045);
        emblem.add(brush);
    }

    return emblem;
}

export function createBirdhouses(forestScene, path) {
    const up = new THREE.Vector3(0, 1, 0);
    const tangent = new THREE.Vector3();
    const right = new THREE.Vector3();
    const point = new THREE.Vector3();
    const pos = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();

    const clickableExteriors = [];
    const houses = [];

    HOUSE_CONFIGS.forEach((cfg) => {
        path.getPointAt(cfg.t, point);
        path.getTangentAt(cfg.t, tangent).normalize();
        right.crossVectors(tangent, up).normalize();

        pos.copy(point).addScaledVector(right, cfg.side * 2.55);

        const group = new THREE.Group();
        group.position.set(pos.x, 0, pos.z);

        lookTarget.copy(point).addScaledVector(tangent, -1.6);
        group.lookAt(lookTarget.x, 0, lookTarget.z);

        // Poste de suporte
        const post = new THREE.Mesh(SHARED_GEO.post, SHARED_MAT.post);
        post.position.y = 1.0;
        post.castShadow = true;
        group.add(post);

        // Tabuleta de madeira no poste a identificar o tema da casinha
        const themeSign = new THREE.Mesh(
            SHARED_GEO.themeSign,
            new THREE.MeshStandardMaterial({
                map: createThemePlaqueTexture(cfg.themeLabel, cfg.accentHex),
                roughness: 0.65,
            })
        );
        themeSign.position.set(0, 1.42, 0.13);
        themeSign.castShadow = true;
        group.add(themeSign);

        // Corpo da casinha
        const bodyGroup = new THREE.Group();
        bodyGroup.position.y = 2.35;
        group.add(bodyGroup);

        const wallMat = new THREE.MeshStandardMaterial({ color: cfg.wallColor, roughness: 0.8, flatShading: true });
        const cabin = new THREE.Mesh(SHARED_GEO.cabin, wallMat);
        cabin.castShadow = true;
        cabin.receiveShadow = true;
        bodyGroup.add(cabin);

        // Número na parede frontal
        const numberPlate = new THREE.Mesh(
            SHARED_GEO.numberPlate,
            new THREE.MeshStandardMaterial({
                map: createHouseNumberTexture(cfg.numberText, cfg.accentHex),
                roughness: 0.55,
            })
        );
        numberPlate.position.set(0, 0.405, 0.485);
        bodyGroup.add(numberPlate);

        // Telhado
        const roofMat = new THREE.MeshStandardMaterial({ color: cfg.roofColor, roughness: 0.7, flatShading: true });
        const roof = new THREE.Mesh(SHARED_GEO.roof, roofMat);
        roof.position.y = 0.82;
        roof.castShadow = true;
        bodyGroup.add(roof);

        // Ícone 3D temático no topo do telhado
        bodyGroup.add(createRoofThemeEmblem(cfg.id));

        // Aro e buraco redondo de entrada
        const holeRing = new THREE.Mesh(SHARED_GEO.holeRing, SHARED_MAT.holeRing);
        holeRing.position.set(0, 0.08, 0.48);
        bodyGroup.add(holeRing);

        const holeMat = cfg.ready ? SHARED_MAT.holeReady : SHARED_MAT.holeLocked;
        const hole = new THREE.Mesh(SHARED_GEO.holeCircle, holeMat);
        hole.position.set(0, 0.08, 0.478);
        bodyGroup.add(hole);

        // Poleiro
        const peg = new THREE.Mesh(SHARED_GEO.peg, SHARED_MAT.post);
        peg.rotation.x = Math.PI / 2;
        peg.position.set(0, -0.22, 0.6);
        bodyGroup.add(peg);

        const warmLight = new THREE.PointLight(COLORS.warmLight, cfg.ready ? 1.2 : 0.2, 3.5);
        warmLight.position.set(0, 0.08, 0.65);
        bodyGroup.add(warmLight);

        forestScene.add(group);

        group.updateMatrixWorld(true);
        const holeWorldPos = new THREE.Vector3(0, 0.08, 0.48);
        hole.localToWorld(holeWorldPos);

        const houseData = {
            ...cfg,
            group,
            bodyGroup,
            holeMat,
            warmLight,
            holeWorldPos,
        };

        // Torna a casinha, a placa do número, o ícone do telhado e a tabuleta clicáveis
        [bodyGroup, themeSign].forEach((obj) => {
            obj.traverse((child) => {
                if (child.isMesh) {
                    child.userData.house = houseData;
                    clickableExteriors.push(child);
                }
            });
        });

        houses.push(houseData);
    });

    return {
        houses,
        clickableExteriors,
        interiors: {
            1: buildHouse1Interior(),
            2: buildHouse2Interior(),
            3: buildHouse3Interior(),
        },
    };
}