import * as THREE from 'three';

// Variáveis globais =====================================================================
// Cores
const grassColors = [0x356332, 0x447539, 0x528540, 0x2d542b, 0x628f44];
const pathColor       = 0x5c4d3c;
const groundNearColor = 0x628c45; // Verde-relva mais claro junto ao caminho
const groundFarColor  = 0x445938; // Verde-floresta bem escuro logo após a margem

//Num de árvores e arbustos para a floresta
const grassCount = 2200;
const pineCount = 240;
const broadleafCount = 190;
const bushCount = 250;
// =======================================================================================

export function createForest(scene) {
  // 1. Definir o trilho curvo pela floresta (Spline)
    const pathPoints = [
        new THREE.Vector3(0, 0, 12),
        new THREE.Vector3(-4, 0, -5),
        new THREE.Vector3(5, 0, -25),
        new THREE.Vector3(-5, 0, -45),
        new THREE.Vector3(3, 0, -65),
        new THREE.Vector3(0, 0, -80),
    ];

    const path = new THREE.CatmullRomCurve3(pathPoints);
    const pathSamples = path.getPoints(120); // Usado para manter o trilho livre de árvores

    // 1.5 Chão com degradê por vértice (claro junto ao caminho -> escuro ao afastar)
    const groundGeo = new THREE.PlaneGeometry(160, 200, 128, 160);
    groundGeo.rotateX(-Math.PI / 2);

    const groundOffsetZ = -35;
    const denseSamples = path.getPoints(240);
    const posAttr = groundGeo.attributes.position;
    const colors = new Float32Array(posAttr.count * 3);

    const nearCol = new THREE.Color(groundNearColor);
    const farCol = new THREE.Color(groundFarColor);
    const tempCol = new THREE.Color();

    for (let i = 0; i < posAttr.count; i++) {
        const wx = posAttr.getX(i);
        const wz = posAttr.getZ(i) + groundOffsetZ;

        // Distância mínima ao quadrado entre o vértice e a curva do trilho
        let minDistSq = Infinity;
        for (let j = 0; j < denseSamples.length; j++) {
            const dx = wx - denseSamples[j].x;
            const dz = wz - denseSamples[j].z;
            const dSq = dx * dx + dz * dz;
            if (dSq < minDistSq) minDistSq = dSq;
        }

        const dist = Math.sqrt(minDistSq);
        // Transição suave entre a borda do caminho (1.4) e a floresta profunda (24.0)
        const factor = THREE.MathUtils.smoothstep(dist, 1.2, 10.0);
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

    // Clareiras de segurança nos pontos do pássaro e das casinhas
    const clearings = [];
    const up = new THREE.Vector3(0, 1, 0);
    const interactiveStops = [
        { t: 0.06, perchSide: 1,  houseSide: null },
        { t: 0.30, perchSide: -1, houseSide: 1 },
        { t: 0.58, perchSide: 1,  houseSide: -1 },
        { t: 0.86, perchSide: -1, houseSide: 1 },
    ];

    interactiveStops.forEach((s) => {
        const pt = path.getPointAt(s.t);
        const tan = path.getTangentAt(s.t).normalize();
        const right = new THREE.Vector3().crossVectors(tan, up).normalize();

        if (s.perchSide !== null) {
            const p = pt.clone().addScaledVector(right, s.perchSide * 2.2);
            clearings.push({ x: p.x, z: p.z, radius: 3.4 });
        }
        if (s.houseSide !== null) {
            const h = pt.clone().addScaledVector(right, s.houseSide * 2.55);
            clearings.push({ x: h.x, z: h.z, radius: 3.4 });
        }
    });

    function isInClearing(x, z) {
        for (let i = 0; i < clearings.length; i++) {
            const r = clearings[i].radius;
            const dx = x - clearings[i].x;
            const dz = z - clearings[i].z;
            if (dx * dx + dz * dz < r * r) return true;
        }
        return false;
    }

  // Função auxiliar: verifica se uma posição (x, z) está demasiado perto do trilho
    function isNearPath(x, z, minDistance = 3.0) {
        for (let i = 0; i < pathSamples.length; i++) {
            const dx = x - pathSamples[i].x;
            const dz = z - pathSamples[i].z;
            if (dx * dx + dz * dz < minDistance * minDistance) {
                return true;
            }
        }
        return false;
    }

    // 2. Desenhar o trilho subtil no chão (uma fita fina ligeiramente acima do solo)
    const tubeGeo = new THREE.TubeGeometry(path, 100, 1.4, 8, false);
    tubeGeo.scale(1, 0.05, 1); // Achata o tubo para parecer um caminho de terra
    const pathMat = new THREE.MeshStandardMaterial({
        color: pathColor,
        roughness: 1,
    });
    const pathMesh = new THREE.Mesh(tubeGeo, pathMat);
    pathMesh.position.y = 0.02;
    pathMesh.receiveShadow = true;
    scene.add(pathMesh);

    // Materiais partilhados (a cor branca base permite variar a cor por instância)
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5a4232, roughness: 0.9 });
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, flatShading: true });

    // Geometrias base
    const pineTrunkGeo = new THREE.CylinderGeometry(0.15, 0.28, 1.6, 6);
    const pineTopGeo = new THREE.ConeGeometry(1.3, 3.8, 7);

    const broadTrunkGeo = new THREE.CylinderGeometry(0.18, 0.32, 2.2, 6);
    const broadTopGeo = new THREE.DodecahedronGeometry(1.5, 0);

    const bushGeo = new THREE.IcosahedronGeometry(0.7, 0);

    // InstancedMeshes
    const pineTrunks = new THREE.InstancedMesh(pineTrunkGeo, trunkMat, pineCount);
    const pineTops = new THREE.InstancedMesh(pineTopGeo, foliageMat, pineCount);

    const broadTrunks = new THREE.InstancedMesh(broadTrunkGeo, trunkMat, broadleafCount);
    const broadTops = new THREE.InstancedMesh(broadTopGeo, foliageMat, broadleafCount);

    const bushes = new THREE.InstancedMesh(bushGeo, foliageMat, bushCount);

    // Ativar sombras apenas nos elementos principais
    [pineTrunks, pineTops, broadTrunks, broadTops].forEach((mesh) => {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
    });

    // Paletas de cores para dar diversidade à floresta
    const pineColors = [0x1f4d36, 0x265c3e, 0x1b3f2d, 0x2e6b47];
    const broadColors = [0x3d7a3e, 0x5c8f3b, 0x7aa33e, 0xc28a3a, 0xa85d38]; // Inclui tons quentes/outono
    const bushColors = [0x2f5e36, 0x3f703c, 0x4b7d42];

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    // Guarda as posições já ocupadas para evitar sobreposições
    const placedTrees = [];
    const treeObstacles = []; // Guarda posição, raio da copa e altura para o pássaro desviar

    function isTooCloseToOthers(x, z, minSpacing) {
        const minDistSq = minSpacing * minSpacing;
        for (let i = 0; i < placedTrees.length; i++) {
            const dx = x - placedTrees[i].x;
            const dz = z - placedTrees[i].z;
            if (dx * dx + dz * dz < minDistSq) {
                return true;
            }
        }
        return false;
    }

    // Função auxiliar para gerar uma posição válida fora do trilho
    function getValidPosition(minSpacing = 3.2, registerPosition = true) {
        let x, z;
        let attempts = 0;
        do {
            x = (Math.random() - 0.5) * 65;
            z = 16 - Math.random() * 140;
            attempts++;
        } while ((isNearPath(x, z) || isTooCloseToOthers(x, z, minSpacing) || isInClearing(x, z)) && attempts < 60);

        // Se não encontrou espaço livre após 60 tentativas, devolve null
        if (attempts >= 60) return null;

        if (registerPosition) {
            placedTrees.push({ x, z });
        }
        return { x, z };
    }

  // Preencher Pinheiros
    for (let i = 0; i < pineCount; i++) {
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

        treeObstacles.push({
            x,
            z,
            radius: 1.35 * scale,
            topY: 5.0 * scale,
        });

        // Tronco
        dummy.position.set(x, 0.8 * scale, z);
        dummy.rotation.set(0, rotY, 0);
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        pineTrunks.setMatrixAt(i, dummy.matrix);

        // Copa
        dummy.position.set(x, 3.1 * scale, z);
        dummy.updateMatrix();
        pineTops.setMatrixAt(i, dummy.matrix);

        color.setHex(pineColors[Math.floor(Math.random() * pineColors.length)]);
        pineTops.setColorAt(i, color);
    }

    // Preencher Árvores Frondosas
    for (let i = 0; i < broadleafCount; i++) {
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

        treeObstacles.push({
            x,
            z,
            radius: 1.55 * scale,
            topY: 4.7 * scale,
        });

        // Tronco
        dummy.position.set(x, 1.1 * scale, z);
        dummy.rotation.set(0, rotY, 0);
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        broadTrunks.setMatrixAt(i, dummy.matrix);

        // Copa ligeiramente irregular
        dummy.position.set(x, 3.1 * scale, z);
        dummy.rotation.set(Math.random() * 0.4, rotY, Math.random() * 0.4);
        dummy.scale.set(scale * (0.9 + Math.random() * 0.3), scale, scale * (0.9 + Math.random() * 0.3));
        dummy.updateMatrix();
        broadTops.setMatrixAt(i, dummy.matrix);

        color.setHex(broadColors[Math.floor(Math.random() * broadColors.length)]);
        broadTops.setColorAt(i, color);
    }

    // Preencher Arbustos
    for (let i = 0; i < bushCount; i++) {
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

        color.setHex(bushColors[Math.floor(Math.random() * bushColors.length)]);
        bushes.setColorAt(i, color);
    }

    // 4. Erva Low-Poly espalhada pelo chão (2200 tufos numa única draw call)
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

            // Base esquerda, base direita e ponta inclinada da folha
            const x1 = b.x - halfW * cos;
            const z1 = b.z - halfW * sin;
            const x2 = b.x + halfW * cos;
            const z2 = b.z + halfW * sin;
            const x3 = b.x + b.leanX;
            const z3 = b.z + b.leanZ;

            positions.push(
                x1, 0, z1,
                x2, 0, z2,
                x3, b.h, z3
            );
        });

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geo.computeVertexNormals();
        return geo;
    }

    const grassGeo = createGrassTuftGeometry();
    const grassMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.9,
        flatShading: true,
        side: THREE.DoubleSide,
    });

    const grassMesh = new THREE.InstancedMesh(grassGeo, grassMat, grassCount);
    grassMesh.receiveShadow = true;

    for (let i = 0; i < grassCount; i++) {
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

        color.setHex(grassColors[Math.floor(Math.random() * grassColors.length)]);
        grassMesh.setColorAt(i, color);
    }

    scene.add(pineTrunks, pineTops, broadTrunks, broadTops, bushes, grassMesh);

    return { path, obstacles: treeObstacles };
}