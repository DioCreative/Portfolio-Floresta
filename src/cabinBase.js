import * as THREE from 'three';

export function createBlurredForestGlassTexture() {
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
        { x: 45, y: 110, r: 46, col: 'rgba(34, 78, 52, 0.45)' },
        { x: 205, y: 105, r: 52, col: 'rgba(46, 96, 56, 0.45)' },
        { x: 128, y: 125, r: 34, col: 'rgba(72, 118, 62, 0.32)' },
        { x: 85, y: 135, r: 38, col: 'rgba(28, 64, 42, 0.38)' },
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

export function createBaseCabinRoom({ wallColor, floorColor, ceilingColor, trimColor, signText, signBorder, lampColor }) {
    const roomScene = new THREE.Scene();
    roomScene.background = new THREE.Color(0xcfe8e8);

    const ambient = new THREE.HemisphereLight(0xffe8cc, 0x3a2416, 0.68);
    roomScene.add(ambient);

    const ceilingFill = new THREE.PointLight(0xffd8a8, 0.75, 15);
    ceilingFill.position.set(0, 3.65, 0.6);
    roomScene.add(ceilingFill);

    const roomWallMat = new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.85 });
    const trimWoodMat = new THREE.MeshStandardMaterial({ color: trimColor, roughness: 0.75 });
    const floorMat = new THREE.MeshStandardMaterial({ color: floorColor, roughness: 0.8 });
    const ceilingMat = new THREE.MeshStandardMaterial({ color: ceilingColor, roughness: 0.9 });

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 6.4), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    roomScene.add(floor);

    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 6.4), ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 4.2;
    roomScene.add(ceiling);

    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 4.2), roomWallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-3.5, 2.1, 0);
    leftWall.receiveShadow = true;
    roomScene.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 4.2), roomWallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(3.5, 2.1, 0);
    rightWall.receiveShadow = true;
    roomScene.add(rightWall);

    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 4.2), roomWallMat);
    backWall.rotation.y = Math.PI;
    backWall.position.set(0, 2.1, 3.2);
    roomScene.add(backWall);

    // Vigas e rodapés
    [[-3.42, -3.12], [3.42, -3.12], [-3.42, 3.12], [3.42, 3.12]].forEach(([cx, cz]) => {
        const beam = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.2, 0.18), trimWoodMat);
        beam.position.set(cx, 2.1, cz);
        roomScene.add(beam);
    });

    const sideBaseboardGeo = new THREE.BoxGeometry(0.08, 0.18, 6.4);
    const leftBaseboard = new THREE.Mesh(sideBaseboardGeo, trimWoodMat);
    leftBaseboard.position.set(-3.46, 0.09, 0);
    const rightBaseboard = new THREE.Mesh(sideBaseboardGeo, trimWoodMat);
    rightBaseboard.position.set(3.46, 0.09, 0);
    const frontBaseboard = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.18, 0.08), trimWoodMat);
    frontBaseboard.position.set(0, 0.09, -3.16);
    roomScene.add(leftBaseboard, rightBaseboard, frontBaseboard);

    // Parede da frente com porta redonda articulada
    const frontWallShape = new THREE.Shape();
    frontWallShape.moveTo(-3.5, 0);
    frontWallShape.lineTo(3.5, 0);
    frontWallShape.lineTo(3.5, 4.2);
    frontWallShape.lineTo(-3.5, 4.2);
    frontWallShape.closePath();

    const doorHole = new THREE.Path();
    doorHole.absarc(0, 1.85, 0.85, 0, Math.PI * 2, false);
    frontWallShape.holes.push(doorHole);

    const frontWall = new THREE.Mesh(new THREE.ShapeGeometry(frontWallShape), roomWallMat);
    frontWall.position.set(0, 0, -3.2);
    roomScene.add(frontWall);

    const doorRingMat = new THREE.MeshStandardMaterial({ color: 0x4a3222, roughness: 0.7 });
    const doorFrame = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.075, 10, 32), doorRingMat);
    doorFrame.position.set(0, 1.85, -3.18);
    roomScene.add(doorFrame);

    const doorTunnel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.855, 0.855, 0.92, 32, 1, true),
        new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.85, side: THREE.BackSide })
    );
    doorTunnel.rotation.x = Math.PI / 2;
    doorTunnel.position.set(0, 1.85, -3.66);
    roomScene.add(doorTunnel);

    const blurGlassTex = createBlurredForestGlassTexture();
    const doorGlassMat = new THREE.MeshBasicMaterial({ map: blurGlassTex, transparent: true, opacity: 0.45 });
    const doorOpeningMesh = new THREE.Mesh(new THREE.CircleGeometry(0.92, 32), doorGlassMat);
    doorOpeningMesh.position.set(0, 1.85, -4.12);
    roomScene.add(doorOpeningMesh);

    const doorPivot = new THREE.Group();
    doorPivot.position.set(-0.84, 1.85, -3.21);
    roomScene.add(doorPivot);

    const doorWoodMat = new THREE.MeshStandardMaterial({ color: 0x6b442a, roughness: 0.75 });
    const doorDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 0.06, 32), doorWoodMat);
    doorDisc.rotation.x = Math.PI / 2;
    doorDisc.position.set(0.84, 0, 0);
    doorPivot.add(doorDisc);

    const slatMat = new THREE.MeshStandardMaterial({ color: 0x52321d, roughness: 0.8 });
    [-0.36, 0, 0.36].forEach((offsetX) => {
        const h = 2 * Math.sqrt(Math.max(0, 0.81 * 0.81 - offsetX * offsetX));
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.03, h, 0.07), slatMat);
        slat.position.set(0.84 + offsetX, 0, 0);
        doorPivot.add(slat);
    });

    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.82, roughness: 0.22 });
    const knobPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.02, 16), goldMat);
    knobPlate.rotation.x = Math.PI / 2;
    knobPlate.position.set(1.46, 0, 0.035);

    const knobBall = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 16), goldMat);
    knobBall.position.set(1.46, 0, 0.08);
    doorPivot.add(knobPlate, knobBall);

    const doorHitMeshes = [doorDisc, knobPlate, knobBall, doorOpeningMesh];

    const signMesh = new THREE.Mesh(
        new THREE.BoxGeometry(2.05, 0.44, 0.08),
        new THREE.MeshStandardMaterial({ map: createDoorSignTexture(signText, signBorder), roughness: 0.6 })
    );
    signMesh.position.set(0, 3.12, -3.15);
    roomScene.add(signMesh);

    const lanternFrameMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.4 });
    const lanternBulbMat = new THREE.MeshBasicMaterial({ color: 0xffedd5 });
    [-1.55, 1.55].forEach((lx) => {
        const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.32, 0.16), lanternFrameMat);
        bracket.position.set(lx, 2.06, -3.12);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.12, 4), lanternFrameMat);
        cap.rotation.y = Math.PI / 4;
        cap.position.set(lx, 2.15, -3.02);
        const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.16), lanternBulbMat);
        bulb.position.set(lx, 1.98, -3.02);
        const wallLampLight = new THREE.PointLight(lampColor, 3.4, 14, 1.5);
        wallLampLight.position.set(lx, 1.98, -2.82);
        roomScene.add(bracket, cap, bulb, wallLampLight);
    });

    // Mini-floresta visível fora da porta
    const outsideGround = new THREE.Mesh(
        new THREE.PlaneGeometry(36, 26),
        new THREE.MeshStandardMaterial({ color: 0x486940, roughness: 0.95 })
    );
    outsideGround.rotation.x = -Math.PI / 2;
    outsideGround.position.set(0, 0.35, -16.35);
    roomScene.add(outsideGround);

    const outsidePath = new THREE.Mesh(
        new THREE.PlaneGeometry(2.2, 25),
        new THREE.MeshStandardMaterial({ color: 0x5c4d3c, roughness: 1 })
    );
    outsidePath.rotation.x = -Math.PI / 2;
    outsidePath.position.set(0.3, 0.37, -15.85);
    roomScene.add(outsidePath);

    const outTrunkMat = new THREE.MeshStandardMaterial({ color: 0x5a4232, roughness: 0.9 });
    const outPineMat = new THREE.MeshStandardMaterial({ color: 0x265c3e, flatShading: true });
    const outBroadMat = new THREE.MeshStandardMaterial({ color: 0x5c8f3b, flatShading: true });

    [
        { x: -2.4, z: -6.5, s: 0.9, type: 'pine' },
        { x:  2.2, z: -7.2, s: 1.0, type: 'broad' },
        { x: -1.3, z: -10.5, s: 1.1, type: 'broad' },
        { x:  1.6, z: -11.5, s: 1.2, type: 'pine' },
        { x: -3.5, z: -12.0, s: 1.15, type: 'pine' },
        { x:  3.4, z: -13.5, s: 1.05, type: 'broad' },
        { x: -0.5, z: -15.5, s: 1.25, type: 'pine' },
        { x:  2.1, z: -16.5, s: 1.1, type: 'pine' },
        { x: -2.6, z: -17.0, s: 1.2, type: 'broad' },
    ].forEach((t) => {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * t.s, 0.26 * t.s, 2.0 * t.s, 6), outTrunkMat);
        trunk.position.set(t.x, 0.35 + 1.0 * t.s, t.z);
        roomScene.add(trunk);

        const top = t.type === 'pine'
            ? new THREE.Mesh(new THREE.ConeGeometry(1.25 * t.s, 3.4 * t.s, 7), outPineMat)
            : new THREE.Mesh(new THREE.DodecahedronGeometry(1.4 * t.s, 0), outBroadMat);
        top.position.set(t.x, 0.35 + 2.8 * t.s, t.z);
        roomScene.add(top);
    });

    return { roomScene, doorPivot, doorHitMeshes, doorRingMat };
}