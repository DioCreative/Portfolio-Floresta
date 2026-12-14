import * as THREE from 'three';

// Variáveis globais =====================================================================
const COLORS = {
    path: 0x5c4d3c,
    groundNear: 0x628c45,
    groundFar: 0x445938,
    horizon: 0xcfe8e8, // Tem de coincidir com SCENE_CONFIG.fogColor em main.js
    skyMid: 0x98cde2,
    skyZenith: 0x5fa6cf,
    sunHalo: 0xfff3d1,
    sunCore: 0xfffbeb,
    cloud: 0xffffff,
    cloudEmissive: 0xdbeafe,
    trunk: 0x5a4232,
    flowerStem: 0x3b6e35,
    motes: 0xfff5c0,
};

const PALETTES = {
    grass: [0x356332, 0x447539, 0x528540, 0x2d542b, 0x628f44],
    pine: [0x1f4d36, 0x265c3e, 0x1b3f2d, 0x2e6b47],
    broadleaf: [0x3d7a3e, 0x5c8f3b, 0x7aa33e, 0xc28a3a, 0xa85d38],
    bush: [0x2f5e36, 0x3f703c, 0x4b7d42],
    pebble: [0x6c6a61, 0x7c786e, 0x57544c, 0x857f74],
    flower: [0xfef9c3, 0xf8fafc, 0xe9d5ff, 0xfde68a],
    mushroom: [0xd97706, 0xb45309, 0xe7d8c9, 0xc2410c],
};

const FOREST_COUNTS = {
    grass: 2200,
    pine: 240,
    broadleaf: 190,
    bush: 250,
    pebble: 260,
    flower: 180,
    mushroom: 40,
    motes: 160,
    clouds: 15,
};

const PATH_WAYPOINTS = [
    new THREE.Vector3(0, 0, 12),
    new THREE.Vector3(-4, 0, -5),
    new THREE.Vector3(5, 0, -25),
    new THREE.Vector3(-5, 0, -45),
    new THREE.Vector3(3, 0, -65),
    new THREE.Vector3(0, 0, -80),
];

const INTERACTIVE_STOPS = [
    { t: 0.06, perchSide: 1,  houseSide: null },
    { t: 0.30, perchSide: -1, houseSide: 1 },
    { t: 0.58, perchSide: 1,  houseSide: -1 },
    { t: 0.86, perchSide: -1, houseSide: 1 },
];
// =======================================================================================

function createSkyAndClouds(scene) {
    const skyGroup = new THREE.Group();

    const skyGeo = new THREE.SphereGeometry(105, 24, 16);
    const pos = skyGeo.attributes.position;
    const skyColors = new Float32Array(pos.count * 3);

    const colHorizon = new THREE.Color(COLORS.horizon);
    const colMid     = new THREE.Color(COLORS.skyMid);
    const colZenith  = new THREE.Color(COLORS.skyZenith);
    const tempCol    = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
        const ny = Math.max(0, pos.getY(i) / 105);
        if (ny < 0.25) {
            tempCol.copy(colHorizon).lerp(colMid, THREE.MathUtils.smoothstep(ny, 0.01, 0.25));
        } else {
            tempCol.copy(colMid).lerp(colZenith, THREE.MathUtils.smoothstep(ny, 0.25, 0.85));
        }
        skyColors[i * 3]     = tempCol.r;
        skyColors[i * 3 + 1] = tempCol.g;
        skyColors[i * 3 + 2] = tempCol.b;
    }
    skyGeo.setAttribute('color', new THREE.BufferAttribute(skyColors, 3));

    const skyDome = new THREE.Mesh(
        skyGeo,
        new THREE.MeshBasicMaterial({
            vertexColors: true,
            side: THREE.BackSide,
            depthWrite: false,
            fog: false,
        })
    );
    skyGroup.add(skyDome);

    const sunDir = new THREE.Vector3(20, 35, 15).normalize();

    const sunHalo = new THREE.Mesh(
        new THREE.CircleGeometry(14, 24),
        new THREE.MeshBasicMaterial({
            color: COLORS.sunHalo,
            transparent: true,
            opacity: 0.24,
            depthWrite: false,
            fog: false,
        })
    );
    sunHalo.position.copy(sunDir).multiplyScalar(96);
    sunHalo.lookAt(0, 0, 0);

    const sunCore = new THREE.Mesh(
        new THREE.CircleGeometry(5.2, 24),
        new THREE.MeshBasicMaterial({
            color: COLORS.sunCore,
            transparent: true,
            opacity: 0.85,
            depthWrite: false,
            fog: false,
        })
    );
    sunCore.position.copy(sunDir).multiplyScalar(95.5);
    sunCore.lookAt(0, 0, 0);
    skyGroup.add(sunHalo, sunCore);

    scene.add(skyGroup);

    const cloudMat = new THREE.MeshStandardMaterial({
        color: COLORS.cloud,
        emissive: COLORS.cloudEmissive,
        emissiveIntensity: 0.42,
        roughness: 0.95,
        flatShading: true,
        fog: false,
    });
    const puffGeo = new THREE.DodecahedronGeometry(1, 0);
    const clouds = [];

    for (let i = 0; i < FOREST_COUNTS.clouds; i++) {
        const cloud = new THREE.Group();
        const puffCount = 3 + (i % 3);

        for (let p = 0; p < puffCount; p++) {
            const puff = new THREE.Mesh(puffGeo, cloudMat);
            puff.scale.set(
                1.6 + Math.random() * 1.4,
                0.65 + Math.random() * 0.45,
                1.2 + Math.random() * 1.0
            );
            puff.position.set(
                (p - (puffCount - 1) / 2) * 1.55,
                (p % 2) * 0.25,
                (Math.random() - 0.5) * 0.8
            );
            puff.rotation.y = Math.random() * Math.PI;
            cloud.add(puff);
        }

        const scale = 1.2 + Math.random() * 0.9;
        cloud.scale.set(scale, scale, scale);
        cloud.position.set(
            (Math.random() - 0.5) * 110,
            23 + Math.random() * 8,
            15 - Math.random() * 115
        );

        scene.add(cloud);
        clouds.push({
            group: cloud,
            speed: 0.42 + Math.random() * 0.42, // Unidades por segundo
        });
    }

    return { skyGroup, clouds };
}

export function createForest(scene) {
    const { skyGroup, clouds } = createSkyAndClouds(scene);

    // 1. Definir o trilho curvo pela floresta (Spline)
    const path = new THREE.CatmullRomCurve3(PATH_WAYPOINTS);
    const pathSamples = path.getPoints(120);

    // 1.5 Chão com degradê por vértice (evita Math.sqrt dentro do ciclo interno)
    const groundGeo = new THREE.PlaneGeometry(160, 200, 128, 160);
    groundGeo.rotateX(-Math.PI / 2);

    const groundOffsetZ = -35;
    const denseSamples = path.getPoints(240);
    const posAttr = groundGeo.attributes.position;
    const colors = new Float32Array(posAttr.count * 3);

    const nearCol = new THREE.Color(COLORS.groundNear);
    const farCol  = new THREE.Color(COLORS.groundFar);
    const tempCol = new THREE.Color();
    const minSqThreshold = 1.2 * 1.2;
    const maxSqThreshold = 10.0 * 10.0;

    for (let i = 0; i < posAttr.count; i++) {
        const wx = posAttr.getX(i);
        const wz = posAttr.getZ(i) + groundOffsetZ;

        let minDistSq = Infinity;
        for (let j = 0; j < denseSamples.length; j++) {
            const dx = wx - denseSamples[j].x;
            const dz = wz - denseSamples[j].z;
            const dSq = dx * dx + dz * dz;
            if (dSq < minDistSq) minDistSq = dSq;
        }

        const factor = minDistSq <= minSqThreshold
            ? 0
            : minDistSq >= maxSqThreshold
                ? 1
                : THREE.MathUtils.smoothstep(Math.sqrt(minDistSq), 1.2, 10.0);

        tempCol.copy(nearCol).lerp(farCol, factor);

        colors[i * 3]     = tempCol.r;
        colors[i * 3 + 1] = tempCol.g;
        colors[i * 3 + 2] = tempCol.b;
    }

    groundGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const groundMesh = new THREE.Mesh(
        groundGeo,
        new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })
    );
    groundMesh.position.z = groundOffsetZ;
    groundMesh.receiveShadow = true;
    scene.add(groundMesh);

    // Clareiras de segurança nos pontos do pássaro, das casinhas e do placar final
    const clearings = [{ x: 0, z: -80, radiusSq: 5.2 * 5.2 }];
    const up = new THREE.Vector3(0, 1, 0);
    const tmpPt = new THREE.Vector3();
    const tmpTan = new THREE.Vector3();
    const tmpRight = new THREE.Vector3();

    INTERACTIVE_STOPS.forEach((s) => {
        path.getPointAt(s.t, tmpPt);
        path.getTangentAt(s.t, tmpTan).normalize();
        tmpRight.crossVectors(tmpTan, up).normalize();

        if (s.perchSide !== null) {
            clearings.push({
                x: tmpPt.x + tmpRight.x * s.perchSide * 2.2,
                z: tmpPt.z + tmpRight.z * s.perchSide * 2.2,
                radiusSq: 3.4 * 3.4,
            });
        }
        if (s.houseSide !== null) {
            clearings.push({
                x: tmpPt.x + tmpRight.x * s.houseSide * 2.55,
                z: tmpPt.z + tmpRight.z * s.houseSide * 2.55,
                radiusSq: 3.4 * 3.4,
            });
        }
    });

    function isInClearing(x, z) {
        for (let i = 0; i < clearings.length; i++) {
            const dx = x - clearings[i].x;
            const dz = z - clearings[i].z;
            if (dx * dx + dz * dz < clearings[i].radiusSq) return true;
        }
        return false;
    }

    function isNearPath(x, z, minDistance = 3.0) {
        const minDistSq = minDistance * minDistance;
        for (let i = 0; i < pathSamples.length; i++) {
            const dx = x - pathSamples[i].x;
            const dz = z - pathSamples[i].z;
            if (dx * dx + dz * dz < minDistSq) return true;
        }
        return false;
    }

    // 2. Desenhar o trilho no chão
    const tubeGeo = new THREE.TubeGeometry(path, 100, 1.4, 8, false);
    tubeGeo.scale(1, 0.05, 1);
    const pathMesh = new THREE.Mesh(
        tubeGeo,
        new THREE.MeshStandardMaterial({ color: COLORS.path, roughness: 1 })
    );
    pathMesh.position.y = 0.02;
    pathMesh.receiveShadow = true;
    scene.add(pathMesh);

    // Materiais e geometrias base partilhados
    const trunkMat = new THREE.MeshStandardMaterial({ color: COLORS.trunk, roughness: 0.9 });
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, flatShading: true });

    const pineTrunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.15, 0.28, 1.6, 6), trunkMat, FOREST_COUNTS.pine);
    const pineTops   = new THREE.InstancedMesh(new THREE.ConeGeometry(1.3, 3.8, 7), foliageMat, FOREST_COUNTS.pine);

    const broadTrunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.18, 0.32, 2.2, 6), trunkMat, FOREST_COUNTS.broadleaf);
    const broadTops   = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1.5, 0), foliageMat, FOREST_COUNTS.broadleaf);

    const bushes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.7, 0), foliageMat, FOREST_COUNTS.bush);

    [pineTrunks, pineTops, broadTrunks, broadTops].forEach((mesh) => {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
    });

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const placedTrees = [];
    const treeObstacles = [];

    function isTooCloseToOthers(x, z, minSpacingSq) {
        for (let i = 0; i < placedTrees.length; i++) {
            const dx = x - placedTrees[i].x;
            const dz = z - placedTrees[i].z;
            if (dx * dx + dz * dz < minSpacingSq) return true;
        }
        return false;
    }

    function getValidPosition(minSpacing = 3.2, registerPosition = true) {
        const minSpacingSq = minSpacing * minSpacing;
        let x, z;
        let attempts = 0;
        do {
            x = (Math.random() - 0.5) * 65;
            z = 16 - Math.random() * 140;
            attempts++;
        } while ((isNearPath(x, z) || isTooCloseToOthers(x, z, minSpacingSq) || isInClearing(x, z)) && attempts < 60);

        if (attempts >= 60) return null;

        if (registerPosition) {
            placedTrees.push({ x, z });
        }
        return { x, z };
    }

    // Preencher Pinheiros
    for (let i = 0; i < FOREST_COUNTS.pine; i++) {
        const pos = getValidPosition(2.5, true);
        if (!pos) {
            dummy.scale.set(0, 0, 0);
            dummy.updateMatrix();
            pineTrunks.setMatrixAt(i, dummy.matrix);
            pineTops.setMatrixAt(i, dummy.matrix);
            continue;
        }
        const { x, z } = pos;
        const scale = 0.75 + Math.random() * 0.9;
        const rotY = Math.random() * Math.PI * 2;

        treeObstacles.push({ x, z, radius: 1.35 * scale, topY: 5.0 * scale });

        dummy.position.set(x, 0.8 * scale, z);
        dummy.rotation.set(0, rotY, 0);
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        pineTrunks.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x, 3.1 * scale, z);
        dummy.updateMatrix();
        pineTops.setMatrixAt(i, dummy.matrix);

        color.setHex(PALETTES.pine[Math.floor(Math.random() * PALETTES.pine.length)]);
        pineTops.setColorAt(i, color);
    }

    // Preencher Árvores Frondosas
    for (let i = 0; i < FOREST_COUNTS.broadleaf; i++) {
        const pos = getValidPosition(3.2, true);
        if (!pos) {
            dummy.scale.set(0, 0, 0);
            dummy.updateMatrix();
            broadTrunks.setMatrixAt(i, dummy.matrix);
            broadTops.setMatrixAt(i, dummy.matrix);
            continue;
        }
        const { x, z } = pos;
        const scale = 0.8 + Math.random() * 0.85;
        const rotY = Math.random() * Math.PI * 2;

        treeObstacles.push({ x, z, radius: 1.55 * scale, topY: 4.7 * scale });

        dummy.position.set(x, 1.1 * scale, z);
        dummy.rotation.set(0, rotY, 0);
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        broadTrunks.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x, 3.1 * scale, z);
        dummy.rotation.set(Math.random() * 0.4, rotY, Math.random() * 0.4);
        dummy.scale.set(scale * (0.9 + Math.random() * 0.3), scale, scale * (0.9 + Math.random() * 0.3));
        dummy.updateMatrix();
        broadTops.setMatrixAt(i, dummy.matrix);

        color.setHex(PALETTES.broadleaf[Math.floor(Math.random() * PALETTES.broadleaf.length)]);
        broadTops.setColorAt(i, color);
    }

    // Preencher Arbustos
    for (let i = 0; i < FOREST_COUNTS.bush; i++) {
        const pos = getValidPosition(1, true);
        if (!pos) {
            dummy.scale.set(0, 0, 0);
            dummy.updateMatrix();
            bushes.setMatrixAt(i, dummy.matrix);
            continue;
        }
        const { x, z } = pos;
        const scale = 0.5 + Math.random() * 0.9;

        dummy.position.set(x, 0.3 * scale, z);
        dummy.rotation.set(Math.random(), Math.random(), Math.random());
        dummy.scale.set(scale * 1.2, scale * 0.7, scale * 1.2);
        dummy.updateMatrix();
        bushes.setMatrixAt(i, dummy.matrix);

        color.setHex(PALETTES.bush[Math.floor(Math.random() * PALETTES.bush.length)]);
        bushes.setColorAt(i, color);
    }

    // 4. Erva Low-Poly espalhada pelo chão
    function createGrassTuftGeometry() {
        const positions = [];
        const blades = [
            { x: -0.06, z:  0.03, h: 0.26, leanX: -0.08, leanZ:  0.05, rot:  0.2 },
            { x:  0.06, z:  0.02, h: 0.32, leanX:  0.09, leanZ:  0.04, rot: -0.4 },
            { x:  0.00, z: -0.06, h: 0.22, leanX:  0.01, leanZ: -0.09, rot:  1.1 },
        ];

        blades.forEach((b) => {
            const halfW = 0.038;
            const cos = Math.cos(b.rot);
            const sin = Math.sin(b.rot);

            positions.push(
                b.x - halfW * cos, 0, b.z - halfW * sin,
                b.x + halfW * cos, 0, b.z + halfW * sin,
                b.x + b.leanX, b.h, b.z + b.leanZ
            );
        });

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geo.computeVertexNormals();
        return geo;
    }

    const grassMesh = new THREE.InstancedMesh(
        createGrassTuftGeometry(),
        new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.9,
            flatShading: true,
            side: THREE.DoubleSide,
        }),
        FOREST_COUNTS.grass
    );
    grassMesh.receiveShadow = true;

    for (let i = 0; i < FOREST_COUNTS.grass; i++) {
        let gx, gz;
        let tries = 0;
        do {
            gx = (Math.random() - 0.5) * 65;
            gz = 16 - Math.random() * 140;
            tries++;
        } while (isNearPath(gx, gz, 1.48) && tries < 20);

        if (tries >= 20) {
            dummy.scale.set(0, 0, 0);
        } else {
            const s = 0.7 + Math.random() * 0.95;
            dummy.position.set(gx, 0, gz);
            dummy.rotation.set(0, Math.random() * Math.PI * 2, 0);
            dummy.scale.set(s, s * (0.8 + Math.random() * 0.6), s);
        }

        dummy.updateMatrix();
        grassMesh.setMatrixAt(i, dummy.matrix);
        color.setHex(PALETTES.grass[Math.floor(Math.random() * PALETTES.grass.length)]);
        grassMesh.setColorAt(i, color);
    }

    // 5. Pedrinhas discretas a bordar o trilho (sem alocar Vector3 no loop)
    const pebbles = new THREE.InstancedMesh(
        new THREE.DodecahedronGeometry(0.14, 0),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true }),
        FOREST_COUNTS.pebble
    );
    pebbles.receiveShadow = true;

    for (let i = 0; i < FOREST_COUNTS.pebble; i++) {
        const t = Math.random() * 0.96;
        path.getPointAt(t, tmpPt);
        path.getTangentAt(t, tmpTan).normalize();
        tmpRight.crossVectors(tmpTan, up).normalize();

        const side = Math.random() < 0.5 ? -1 : 1;
        const offset = side * (1.30 + Math.random() * 0.34);

        dummy.position.set(tmpPt.x + tmpRight.x * offset, 0.02, tmpPt.z + tmpRight.z * offset);
        dummy.rotation.set(Math.random() * 0.3, Math.random() * Math.PI * 2, Math.random() * 0.3);
        dummy.scale.set(0.65 + Math.random() * 1.1, 0.35 + Math.random() * 0.45, 0.65 + Math.random() * 1.1);
        dummy.updateMatrix();
        pebbles.setMatrixAt(i, dummy.matrix);

        color.setHex(PALETTES.pebble[Math.floor(Math.random() * PALETTES.pebble.length)]);
        pebbles.setColorAt(i, color);
    }

    // 6. Pequenas flores silvestres com caule preso ao chão
    const stemGeo = new THREE.CylinderGeometry(0.008, 0.012, 0.14, 4);
    stemGeo.translate(0, 0.07, 0);
    const flowerStems = new THREE.InstancedMesh(
        stemGeo,
        new THREE.MeshStandardMaterial({ color: COLORS.flowerStem, roughness: 0.9, flatShading: true }),
        FOREST_COUNTS.flower
    );

    const flowerGeo = new THREE.ConeGeometry(0.065, 0.06, 5);
    flowerGeo.rotateX(Math.PI);
    flowerGeo.translate(0, 0.15, 0);
    const flowers = new THREE.InstancedMesh(
        flowerGeo,
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, flatShading: true }),
        FOREST_COUNTS.flower
    );

    for (let i = 0; i < FOREST_COUNTS.flower; i++) {
        const t = Math.random() * 0.94;
        path.getPointAt(t, tmpPt);
        path.getTangentAt(t, tmpTan).normalize();
        tmpRight.crossVectors(tmpTan, up).normalize();

        const side = Math.random() < 0.5 ? -1 : 1;
        const offset = side * (1.65 + Math.random() * 5.5);
        const fx = tmpPt.x + tmpRight.x * offset;
        const fz = tmpPt.z + tmpRight.z * offset;

        if (isNearPath(fx, fz, 1.55)) {
            dummy.scale.set(0, 0, 0);
        } else {
            const s = 0.8 + Math.random() * 0.7;
            dummy.position.set(fx, 0, fz);
            dummy.rotation.set((Math.random() - 0.5) * 0.25, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.25);
            dummy.scale.set(s, s, s);
        }

        dummy.updateMatrix();
        flowerStems.setMatrixAt(i, dummy.matrix);
        flowers.setMatrixAt(i, dummy.matrix);
        color.setHex(PALETTES.flower[Math.floor(Math.random() * PALETTES.flower.length)]);
        flowers.setColorAt(i, color);
    }

    // 7. Pequenos cogumelos junto à base das árvores
    const mushrooms = new THREE.InstancedMesh(
        new THREE.ConeGeometry(0.11, 0.09, 6),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, flatShading: true }),
        FOREST_COUNTS.mushroom
    );

    for (let i = 0; i < FOREST_COUNTS.mushroom; i++) {
        if (placedTrees.length === 0) {
            dummy.scale.set(0, 0, 0);
        } else {
            const tree = placedTrees[Math.floor(Math.random() * placedTrees.length)];
            const angle = Math.random() * Math.PI * 2;
            const dist = 0.38 + Math.random() * 0.45;
            const s = 0.7 + Math.random() * 0.8;

            dummy.position.set(tree.x + Math.cos(angle) * dist, 0.08 * s, tree.z + Math.sin(angle) * dist);
            dummy.rotation.set((Math.random() - 0.5) * 0.25, Math.random() * Math.PI, (Math.random() - 0.5) * 0.25);
            dummy.scale.set(s, s, s);
        }
        dummy.updateMatrix();
        mushrooms.setMatrixAt(i, dummy.matrix);
        color.setHex(PALETTES.mushroom[Math.floor(Math.random() * PALETTES.mushroom.length)]);
        mushrooms.setColorAt(i, color);
    }

    // 8. Partículas subtis de pólen / luz na floresta
    const motePositions = new Float32Array(FOREST_COUNTS.motes * 3);
    const motePhases = new Float32Array(FOREST_COUNTS.motes);

    for (let i = 0; i < FOREST_COUNTS.motes; i++) {
        motePositions[i * 3]     = (Math.random() - 0.5) * 28;
        motePositions[i * 3 + 1] = 0.6 + Math.random() * 3.8;
        motePositions[i * 3 + 2] = 14 - Math.random() * 98;
        motePhases[i] = Math.random() * Math.PI * 2;
    }

    const moteGeo = new THREE.BufferGeometry();
    const moteAttr = new THREE.BufferAttribute(motePositions, 3);
    moteGeo.setAttribute('position', moteAttr);

    const motes = new THREE.Points(
        moteGeo,
        new THREE.PointsMaterial({
            color: COLORS.motes,
            size: 0.065,
            transparent: true,
            opacity: 0.52,
            depthWrite: false,
        })
    );

    scene.add(pineTrunks, pineTops, broadTrunks, broadTops, bushes, grassMesh, pebbles, flowerStems, flowers, mushrooms, motes);

    // Atualização suave a cada frame (independente da taxa de atualização)
    function update(elapsedTime, camera, delta = 0.016) {
        if (camera) {
            skyGroup.position.set(camera.position.x, 0, camera.position.z);
        }

        for (let i = 0; i < clouds.length; i++) {
            const c = clouds[i];
            c.group.position.x += c.speed * delta;
            if (c.group.position.x > 62) {
                c.group.position.x = -62;
            }
        }

        const posArr = moteAttr.array;
        const driftStep = delta * 0.048;
        for (let i = 0; i < FOREST_COUNTS.motes; i++) {
            posArr[i * 3 + 1] += Math.sin(elapsedTime * 0.9 + motePhases[i]) * driftStep;
        }
        moteAttr.needsUpdate = true;
    }

    return { path, obstacles: treeObstacles, update };
}