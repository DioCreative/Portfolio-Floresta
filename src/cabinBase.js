import * as THREE from 'three';

// Variáveis globais =====================================================================
const ROOM_DIMENSIONS = {
    width: 7.0,
    depth: 6.4,
    height: 4.2,
    doorRadius: 0.85,
    doorY: 1.85,
};

const CABIN_COLORS = {
    background: 0xcfe8e8,
    ambientSky: 0xffe8cc,
    ambientGround: 0x3a2416,
    ceilingFill: 0xffd8a8,
    doorFrame: 0x4a3222,
    doorTunnel: 0x3b2618,
    doorWood: 0x6b442a,
    doorSlat: 0x52321d,
    knobGold: 0xfbbf24,
    lanternFrame: 0x1e293b,
    lanternBulb: 0xffedd5,
    outsideGround: 0x486940,
    outsidePath: 0x5c4d3c,
    outTrunk: 0x5a4232,
    outPine: 0x265c3e,
    outBroad: 0x5c8f3b,
    outsideLight: 0xdbeafe,
};

const OUTSIDE_TREES = [
    { x: -2.4, z: -6.5,  s: 0.90, type: 'pine' },
    { x:  2.2, z: -7.2,  s: 1.00, type: 'broad' },
    { x: -1.3, z: -10.5, s: 1.10, type: 'broad' },
    { x:  1.6, z: -11.5, s: 1.20, type: 'pine' },
    { x: -3.5, z: -12.0, s: 1.15, type: 'pine' },
    { x:  3.4, z: -13.5, s: 1.05, type: 'broad' },
    { x: -0.5, z: -15.5, s: 1.25, type: 'pine' },
    { x:  2.1, z: -16.5, s: 1.10, type: 'pine' },
    { x: -2.6, z: -17.0, s: 1.20, type: 'broad' },
];
// =======================================================================================

// Cache da textura do vidro fosco (gerada 1 vez e partilhada pelas 3 casinhas)
let cachedBlurredGlassTexture = null;

export function createBlurredForestGlassTexture() {
    if (cachedBlurredGlassTexture) return cachedBlurredGlassTexture;

    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, 'rgba(207, 232, 232, 0.45)');
    grad.addColorStop(0.62, 'rgba(185, 215, 205, 0.35)');
    grad.addColorStop(1, 'rgba(55, 85, 52, 0.45)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    ctx.filter = 'blur(12px)';
    const blobs = [
        { x: 45,  y: 110, r: 46, col: 'rgba(34, 78, 52, 0.45)' },
        { x: 205, y: 105, r: 52, col: 'rgba(46, 96, 56, 0.45)' },
        { x: 128, y: 125, r: 34, col: 'rgba(72, 118, 62, 0.32)' },
        { x: 85,  y: 135, r: 38, col: 'rgba(28, 64, 42, 0.38)' },
        { x: 170, y: 130, r: 36, col: 'rgba(85, 115, 58, 0.34)' },
    ];
    blobs.forEach((b) => {
        ctx.fillStyle = b.col;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    cachedBlurredGlassTexture = tex;
    return tex;
}

export function createDoorSignTexture(titleText, borderColor = '#d97706') {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#3b2618';
    ctx.fillRect(0, 0, 512, 128);

    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, 492, 108);

    ctx.fillStyle = '#fef3c7';
    ctx.font = 'bold 28px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(titleText, 256, 66);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

// Geometrias e materiais estruturais partilhados entre as 3 salas
const SHARED_GEO = (() => {
    const halfW = ROOM_DIMENSIONS.width / 2;

    const frontWallShape = new THREE.Shape();
    frontWallShape.moveTo(-halfW, 0);
    frontWallShape.lineTo(halfW, 0);
    frontWallShape.lineTo(halfW, ROOM_DIMENSIONS.height);
    frontWallShape.lineTo(-halfW, ROOM_DIMENSIONS.height);
    frontWallShape.closePath();

    const doorHole = new THREE.Path();
    doorHole.absarc(0, ROOM_DIMENSIONS.doorY, ROOM_DIMENSIONS.doorRadius, 0, Math.PI * 2, false);
    frontWallShape.holes.push(doorHole);

    return {
        floorCeiling: new THREE.PlaneGeometry(ROOM_DIMENSIONS.width, ROOM_DIMENSIONS.depth),
        sideWall: new THREE.PlaneGeometry(ROOM_DIMENSIONS.depth, ROOM_DIMENSIONS.height),
        backWall: new THREE.PlaneGeometry(ROOM_DIMENSIONS.width, ROOM_DIMENSIONS.height),
        cornerBeam: new THREE.BoxGeometry(0.18, ROOM_DIMENSIONS.height, 0.18),
        sideBaseboard: new THREE.BoxGeometry(0.08, 0.18, ROOM_DIMENSIONS.depth),
        frontBaseboard: new THREE.BoxGeometry(ROOM_DIMENSIONS.width, 0.18, 0.08),
        frontWall: new THREE.ShapeGeometry(frontWallShape),
        doorFrame: new THREE.TorusGeometry(0.66, 0.075, 10, 32),
        doorTunnel: new THREE.CylinderGeometry(0.86, 0.86, 0.8, 32, 1, true),
        doorGlass: new THREE.CircleGeometry(0.92, 32),
        doorDisc: new THREE.CylinderGeometry(0.7, 0.7, 0.09, 32),
        knobPlate: new THREE.CylinderGeometry(0.055, 0.055, 0.02, 16),
        knobBall: new THREE.SphereGeometry(0.065, 16, 16),
        signBox: new THREE.BoxGeometry(2.05, 0.44, 0.08),
        lanternBracket: new THREE.BoxGeometry(0.08, 0.32, 0.16),
        lanternCap: new THREE.ConeGeometry(0.16, 0.12, 4),
        lanternBulb: new THREE.BoxGeometry(0.16, 0.22, 0.16),
        outsideGround: new THREE.PlaneGeometry(36, 26),
        outsidePath: new THREE.PlaneGeometry(2.2, 25),
        outTrunk: new THREE.CylinderGeometry(0.16, 0.26, 2.0, 6),
        outPine: new THREE.ConeGeometry(1.25, 3.4, 7),
        outBroad: new THREE.DodecahedronGeometry(1.4, 0),
    };
})();

const SHARED_MAT = {
    doorTunnel: new THREE.MeshStandardMaterial({ color: CABIN_COLORS.doorTunnel, roughness: 0.85, side: THREE.BackSide }),
    doorWood: new THREE.MeshStandardMaterial({ color: CABIN_COLORS.doorWood, roughness: 0.96, metalness: 0.0 }),
    doorSlat: new THREE.MeshStandardMaterial({ color: CABIN_COLORS.doorSlat, roughness: 0.96, metalness: 0.0 }),
    knobGold: new THREE.MeshStandardMaterial({ color: CABIN_COLORS.knobGold, metalness: 0.82, roughness: 0.22 }),
    lanternFrame: new THREE.MeshStandardMaterial({ color: CABIN_COLORS.lanternFrame, metalness: 0.6, roughness: 0.4 }),
    lanternBulb: new THREE.MeshBasicMaterial({ color: CABIN_COLORS.lanternBulb }),
    outsideGround: new THREE.MeshStandardMaterial({ color: CABIN_COLORS.outsideGround, roughness: 0.95 }),
    outsidePath: new THREE.MeshStandardMaterial({ color: CABIN_COLORS.outsidePath, roughness: 1 }),
    outTrunk: new THREE.MeshStandardMaterial({ color: CABIN_COLORS.outTrunk, roughness: 0.9 }),
    outPine: new THREE.MeshStandardMaterial({ color: CABIN_COLORS.outPine, flatShading: true }),
    outBroad: new THREE.MeshStandardMaterial({ color: CABIN_COLORS.outBroad, flatShading: true }),
};

export function createBaseCabinRoom({ wallColor, floorColor, ceilingColor, trimColor, signText, signBorder, lampColor }) {
    const roomScene = new THREE.Scene();
    roomScene.background = new THREE.Color(CABIN_COLORS.background);

    const ambient = new THREE.HemisphereLight(CABIN_COLORS.ambientSky, CABIN_COLORS.ambientGround, 0.68);
    roomScene.add(ambient);

    const ceilingFill = new THREE.PointLight(CABIN_COLORS.ceilingFill, 0.75, 15);
    ceilingFill.position.set(0, 3.65, 0.6);
    roomScene.add(ceilingFill);

    const roomWallMat = new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.85 });
    const trimWoodMat = new THREE.MeshStandardMaterial({ color: trimColor, roughness: 0.75 });
    const floorMat = new THREE.MeshStandardMaterial({ color: floorColor, roughness: 0.8 });
    const ceilingMat = new THREE.MeshStandardMaterial({ color: ceilingColor, roughness: 0.9 });

    const floor = new THREE.Mesh(SHARED_GEO.floorCeiling, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    roomScene.add(floor);

    const ceiling = new THREE.Mesh(SHARED_GEO.floorCeiling, ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = ROOM_DIMENSIONS.height;
    roomScene.add(ceiling);

    const leftWall = new THREE.Mesh(SHARED_GEO.sideWall, roomWallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-3.5, 2.1, 0);
    leftWall.receiveShadow = true;
    roomScene.add(leftWall);

    const rightWall = new THREE.Mesh(SHARED_GEO.sideWall, roomWallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(3.5, 2.1, 0);
    rightWall.receiveShadow = true;
    roomScene.add(rightWall);

    const backWall = new THREE.Mesh(SHARED_GEO.backWall, roomWallMat);
    backWall.rotation.y = Math.PI;
    backWall.position.set(0, 2.1, 3.2);
    roomScene.add(backWall);

    // Vigas e rodapés
    [[-3.42, -3.12], [3.42, -3.12], [-3.42, 3.12], [3.42, 3.12]].forEach(([cx, cz]) => {
        const beam = new THREE.Mesh(SHARED_GEO.cornerBeam, trimWoodMat);
        beam.position.set(cx, 2.1, cz);
        roomScene.add(beam);
    });

    const leftBaseboard = new THREE.Mesh(SHARED_GEO.sideBaseboard, trimWoodMat);
    leftBaseboard.position.set(-3.46, 0.09, 0);
    const rightBaseboard = new THREE.Mesh(SHARED_GEO.sideBaseboard, trimWoodMat);
    rightBaseboard.position.set(3.46, 0.09, 0);
    const frontBaseboard = new THREE.Mesh(SHARED_GEO.frontBaseboard, trimWoodMat);
    frontBaseboard.position.set(0, 0.09, -3.16);
    roomScene.add(leftBaseboard, rightBaseboard, frontBaseboard);

    // Parede da frente com porta redonda articulada
    const frontWall = new THREE.Mesh(SHARED_GEO.frontWall, roomWallMat);
    frontWall.position.set(0, 0, -3.2);
    roomScene.add(frontWall);

    const doorRingMat = new THREE.MeshStandardMaterial({
        color: CABIN_COLORS.doorFrame,
        roughness: 0.72,
        metalness: 0.05,
    });
    const doorFrame = new THREE.Mesh(SHARED_GEO.doorFrame, doorRingMat);
    doorFrame.position.set(0, ROOM_DIMENSIONS.doorY, -2.5);
    roomScene.add(doorFrame);

    const doorTunnel = new THREE.Mesh(SHARED_GEO.doorTunnel, SHARED_MAT.doorTunnel);
    doorTunnel.rotation.x = Math.PI / 2;
    doorTunnel.position.set(0, ROOM_DIMENSIONS.doorY, -3.66);
    roomScene.add(doorTunnel);

    const blurGlassTex = createBlurredForestGlassTexture();
    const doorGlassMat = new THREE.MeshBasicMaterial({ map: blurGlassTex, transparent: true, opacity: 0.55 });
    const doorOpeningMesh = new THREE.Mesh(SHARED_GEO.doorGlass, doorGlassMat);
    doorOpeningMesh.position.set(0, ROOM_DIMENSIONS.doorY, -4.12);
    roomScene.add(doorOpeningMesh);

    // Luz suave vinda do exterior para iluminar o vão e a porta ao abrir
    const outsideLight = new THREE.PointLight(CABIN_COLORS.outsideLight, 0.45, 5.5, 1.6);
    outsideLight.position.set(0.45, ROOM_DIMENSIONS.doorY + 0.2, -3.42);
    roomScene.add(outsideLight);

    const doorPivot = new THREE.Group();
    doorPivot.position.set(-0.84, ROOM_DIMENSIONS.doorY, -3.07);
    roomScene.add(doorPivot);

    const doorDisc = new THREE.Mesh(SHARED_GEO.doorDisc, SHARED_MAT.doorWood);
    doorDisc.rotation.x = Math.PI / 2;
    doorDisc.position.set(0.84, 0, 0);
    doorPivot.add(doorDisc);

    [-0.36, 0, 0.36].forEach((offsetX) => {
        const h = 2 * Math.sqrt(Math.max(0, 0.69 * 0.69 - offsetX * offsetX));
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.03, h, 0.10), SHARED_MAT.doorSlat);
        slat.position.set(0.86 + offsetX, 0, 0);
        doorPivot.add(slat);
    });

    const knobPlate = new THREE.Mesh(SHARED_GEO.knobPlate, SHARED_MAT.knobGold);
    knobPlate.rotation.x = Math.PI / 2;
    knobPlate.position.set(1.35, 0, 0.05);

    const knobBall = new THREE.Mesh(SHARED_GEO.knobBall, SHARED_MAT.knobGold);
    knobBall.position.set(1.35, 0, 0.095);
    doorPivot.add(knobPlate, knobBall);

    const doorHitMeshes = [doorDisc, knobPlate, knobBall, doorOpeningMesh];

    const signMesh = new THREE.Mesh(
        SHARED_GEO.signBox,
        new THREE.MeshStandardMaterial({ map: createDoorSignTexture(signText, signBorder), roughness: 0.6 })
    );
    signMesh.position.set(0, 3.12, -3.15);
    roomScene.add(signMesh);

    [-1.55, 1.55].forEach((lx) => {
        const bracket = new THREE.Mesh(SHARED_GEO.lanternBracket, SHARED_MAT.lanternFrame);
        bracket.position.set(lx, 2.06, -3.12);
        const cap = new THREE.Mesh(SHARED_GEO.lanternCap, SHARED_MAT.lanternFrame);
        cap.rotation.y = Math.PI / 4;
        cap.position.set(lx, 2.15, -3.02);
        const bulb = new THREE.Mesh(SHARED_GEO.lanternBulb, SHARED_MAT.lanternBulb);
        bulb.position.set(lx, 1.98, -3.02);
        const wallLampLight = new THREE.PointLight(lampColor, 3.4, 14, 1.5);
        wallLampLight.position.set(lx, 1.98, -2.82);
        roomScene.add(bracket, cap, bulb, wallLampLight);
    });

    // Mini-floresta exterior instanciada (reduz 18 draw calls para apenas 3)
    const outsideGround = new THREE.Mesh(SHARED_GEO.outsideGround, SHARED_MAT.outsideGround);
    outsideGround.rotation.x = -Math.PI / 2;
    outsideGround.position.set(0, 0.35, -16.35);
    roomScene.add(outsideGround);

    const outsidePath = new THREE.Mesh(SHARED_GEO.outsidePath, SHARED_MAT.outsidePath);
    outsidePath.rotation.x = -Math.PI / 2;
    outsidePath.position.set(0.3, 0.37, -15.85);
    roomScene.add(outsidePath);

    const pineTrees = OUTSIDE_TREES.filter((t) => t.type === 'pine');
    const broadTrees = OUTSIDE_TREES.filter((t) => t.type === 'broad');

    const trunkInst = new THREE.InstancedMesh(SHARED_GEO.outTrunk, SHARED_MAT.outTrunk, OUTSIDE_TREES.length);
    const pineInst = new THREE.InstancedMesh(SHARED_GEO.outPine, SHARED_MAT.outPine, pineTrees.length);
    const broadInst = new THREE.InstancedMesh(SHARED_GEO.outBroad, SHARED_MAT.outBroad, broadTrees.length);

    const dummy = new THREE.Object3D();
    let pineIdx = 0;
    let broadIdx = 0;

    OUTSIDE_TREES.forEach((t, i) => {
        dummy.scale.set(t.s, t.s, t.s);
        dummy.rotation.set(0, 0, 0);

        dummy.position.set(t.x, 0.35 + 1.0 * t.s, t.z);
        dummy.updateMatrix();
        trunkInst.setMatrixAt(i, dummy.matrix);

        dummy.position.set(t.x, 0.35 + 2.8 * t.s, t.z);
        dummy.updateMatrix();
        if (t.type === 'pine') {
            pineInst.setMatrixAt(pineIdx++, dummy.matrix);
        } else {
            broadInst.setMatrixAt(broadIdx++, dummy.matrix);
        }
    });

    roomScene.add(trunkInst, pineInst, broadInst);

    return { roomScene, doorPivot, doorHitMeshes, doorRingMat };
}