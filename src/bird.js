import * as THREE from 'three';

// Variáveis globais (Cores) =============================================================
const birdBodyColor = 0xe66a3c; // Cor do corpo e cabeça
const birdWingColor = 0x2b3a42; // Cor das asas e cauda
const birdBeakColor = 0xf4c430; // Cor do bico
const birdEyeColor  = 0x111111; // Cor dos olhos
const branchColor   = 0x4a3525; // Cor dos troncos e ramos
// =======================================================================================

export function createBirdGuide(scene, path, obstacles = [], boardPerchPos = null) {
    // 1. Definir os 4 pontos de paragem ao longo do trilho (Início + 3 Casinhas)
    const stopConfigs = [
        { t: 0.06, side: 1,  backLimit: -1.0 }, // Ramo inicial (direita)
        { t: 0.30, side: -1, backLimit: 0.02 }, // Casinha 1 (esquerda)
        { t: 0.58, side: 1,  backLimit: 0.26 }, // Casinha 2 (direita)
        { t: 0.86, side: -1, backLimit: 0.54 }, // Casinha 3 (esquerda)
    ];

    const perches = [];
    const branchMat = new THREE.MeshStandardMaterial({ color: branchColor, roughness: 0.9 });
    const up = new THREE.Vector3(0, 1, 0);

    stopConfigs.forEach((cfg) => {
        const point = path.getPointAt(cfg.t);
        const tangent = path.getTangentAt(cfg.t).normalize();
        const right = new THREE.Vector3().crossVectors(tangent, up).normalize();

        const trunkPos = point.clone().addScaledVector(right, cfg.side * 2.4);

        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 2.8, 6), branchMat);
        post.position.set(trunkPos.x, 1.4, trunkPos.z);
        post.castShadow = true;
        scene.add(post);

        const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.07, 1.1, 5), branchMat);
        const perchPos = trunkPos.clone().addScaledVector(right, -cfg.side * 0.55);
        perchPos.y = 2.255;

        branch.position.copy(trunkPos).lerp(perchPos, 0.5);
        branch.position.y = 2.2;
        branch.lookAt(perchPos);
        branch.rotateX(Math.PI / 2);
        scene.add(branch);

        perches.push({
            t: cfg.t,
            pos: perchPos,
            side: cfg.side,
            backLimit: cfg.backLimit,
        });
    });

    if (boardPerchPos) {
        perches.push({
            t: 0.955,
            pos: boardPerchPos.clone(),
            side: 0,
            backLimit: 0.82,
            isBoardStop: true,
        });
    }

    // 2. Construir o Pássaro Low-Poly
    const bird = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({ color: birdBodyColor, flatShading: true });
    const wingMat = new THREE.MeshStandardMaterial({ color: birdWingColor, flatShading: true });
    const beakMat = new THREE.MeshStandardMaterial({ color: birdBeakColor, flatShading: true });

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 7, 6), bodyMat);
    body.scale.set(0.85, 0.85, 1.35);
    body.position.y = 0.135;
    bird.add(body);

    // Grupo da cabeça para o bico acompanhar o inclinar da cabeça
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.255, 0.16);
    bird.add(headGroup);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 7, 6), bodyMat);
    headGroup.add(head);

    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 5), beakMat);
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, -0.01, 0.12);
    headGroup.add(beak);

    // Olhos pretos com ligeiro brilho para dar expressão
    const eyeMat = new THREE.MeshStandardMaterial({ color: birdEyeColor, roughness: 0.2 });
    const eyeGeo = new THREE.SphereGeometry(0.02, 5, 5);

    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(0.054, 0.025, 0.074);
    headGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(-0.054, 0.025, 0.074);
    headGroup.add(rightEye);

    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 4), wingMat);
    tail.rotation.x = -Math.PI / 2.3;
    tail.position.set(0, 0.155, -0.25);
    bird.add(tail);

    // Geometrias dos 2 retângulos de cada asa
    const leftInnerGeo = new THREE.BoxGeometry(0.14, 0.024, 0.13);
    leftInnerGeo.translate(0.07, 0, 0);

    const leftOuterGeo = new THREE.BoxGeometry(0.13, 0.02, 0.10);
    leftOuterGeo.translate(0.065, 0, -0.01);

    const rightInnerGeo = new THREE.BoxGeometry(0.14, 0.024, 0.13);
    rightInnerGeo.translate(-0.07, 0, 0);

    const rightOuterGeo = new THREE.BoxGeometry(0.13, 0.02, 0.10);
    rightOuterGeo.translate(-0.065, 0, -0.01);

    // Asa Esquerda
    const leftInnerWing = new THREE.Mesh(leftInnerGeo, wingMat);
    leftInnerWing.position.set(0.12, 0.20, 0.01);
    leftInnerWing.rotation.set(0.52, 0.15, -1.52);
    bird.add(leftInnerWing);

    const leftOuterWing = new THREE.Mesh(leftOuterGeo, wingMat);
    leftOuterWing.position.set(0.14, 0, 0);
    leftOuterWing.rotation.set(0, -0.25, -0.18);
    leftInnerWing.add(leftOuterWing);

    // Asa Direita
    const rightInnerWing = new THREE.Mesh(rightInnerGeo, wingMat);
    rightInnerWing.position.set(-0.12, 0.20, 0.01);
    rightInnerWing.rotation.set(0.52, -0.15, 1.52);
    bird.add(rightInnerWing);

    const rightOuterWing = new THREE.Mesh(rightOuterGeo, wingMat);
    rightOuterWing.position.set(-0.14, 0, 0);
    rightOuterWing.rotation.set(0, 0.25, 0.18);
    rightInnerWing.add(rightOuterWing);

    bird.position.copy(perches[0].pos);
    scene.add(bird);

    // 3. Máquina de Estados do Pássaro
    let state = 'PERCHED';
    let currentStop = 0;
    let targetStop = 0;

    // Controlo do inclinar aleatório da cabeça
    let headTiltTimer = 1.6;
    let targetHeadTilt = 0;

    let flightTime = 0;
    let flightDuration = 2.8;
    let startT = 0;
    const startPos = new THREE.Vector3();
    const endPos = new THREE.Vector3();
    const prevPos = new THREE.Vector3();
    const screenPos = new THREE.Vector3();
    const tempMatrix = new THREE.Matrix4();
    const targetQuat = new THREE.Quaternion();

    function startForwardFlight(nextStopIndex) {
        state = 'FLYING_FORWARD';
        targetStop = nextStopIndex;
        startT = perches[currentStop].t;
        startPos.copy(bird.position);
        endPos.copy(perches[nextStopIndex].pos);
        flightTime = 0;
        flightDuration = 2.8;
    }

    function startExitFlight(prevStopIndex) {
        state = 'FLYING_OUT';
        targetStop = prevStopIndex;
        startPos.copy(bird.position);
        endPos.copy(perches[currentStop].pos).add(
            new THREE.Vector3(perches[currentStop].side * 12, 7, -3)
        );
        flightTime = 0;
        flightDuration = 1.0;
    }

    const desiredPos = new THREE.Vector3();
    const avoidedPos = new THREE.Vector3();

    function avoidTrees(pos, margin = 0.6, addLift = true) {
        for (let i = 0; i < obstacles.length; i++) {
            const obs = obstacles[i];
            if (pos.y > obs.topY + 0.4) continue;

            const dx = pos.x - obs.x;
            const dz = pos.z - obs.z;
            const minDist = obs.radius + margin;
            const distSq = dx * dx + dz * dz;

            if (distSq < minDist * minDist) {
                const dist = Math.sqrt(distSq);
                const nx = dist > 0.001 ? dx / dist : 1;
                const nz = dist > 0.001 ? dz / dist : 0;

                pos.x = obs.x + nx * minDist;
                pos.z = obs.z + nz * minDist;

                if (addLift) {
                    const penetration = 1 - dist / minDist;
                    pos.y += penetration * 0.45;
                }
            }
        }
    }

    function update(delta, elapsedTime, progress, camera) {
        camera.updateMatrixWorld();

        if (state === 'PERCHED') {
            if (currentStop > 0 && progress < perches[currentStop].backLimit) {
                startExitFlight(currentStop - 1);
            } else if (currentStop < perches.length - 1) {
                screenPos.copy(perches[currentStop].pos).project(camera);
                const outOfSideView = Math.abs(screenPos.x) > 1.02 || screenPos.z > 1.0;

                if (outOfSideView && progress > perches[currentStop].t - 0.04) {
                    startForwardFlight(currentStop + 1);
                }
            }
        }

        if (state === 'PERCHED') {
            bird.position.copy(perches[currentStop].pos);

            // Respiração subtil (expansão do peito para a frente)
            const breath = (Math.sin(elapsedTime * 3) + 1) * 0.3;
            body.scale.set(
                0.85 + breath * 0.04,
                0.85 + breath * 0.03,
                1.35 + breath * 0.12
            );
            body.position.z = breath * 0.018;

            // Temporizador aleatório para inclinar a cabeça de forma curiosa
            headTiltTimer -= delta;
            if (headTiltTimer <= 0) {
                if (targetHeadTilt !== 0 && Math.random() < 0.65) {
                    // Volta à posição direita
                    targetHeadTilt = 0;
                    headTiltTimer = 1.8 + Math.random() * 2.5;
                } else {
                    // Inclina para a esquerda ou direita (~20° a 30°)
                    const dir = targetHeadTilt !== 0
                        ? -Math.sign(targetHeadTilt)
                        : (Math.random() < 0.5 ? -1 : 1);
                    targetHeadTilt = dir * (0.32 + Math.random() * 0.2);
                    headTiltTimer = 0.8 + Math.random() * 1.1;
                }
            }
            headGroup.rotation.z = THREE.MathUtils.lerp(
                headGroup.rotation.z,
                targetHeadTilt,
                1 - Math.exp(-16 * delta)
            );

            tempMatrix.lookAt(
                new THREE.Vector3(camera.position.x, bird.position.y, camera.position.z),
                bird.position,
                up
            );
            targetQuat.setFromRotationMatrix(tempMatrix);
            bird.quaternion.slerp(targetQuat, 1 - Math.exp(-8 * delta));

            // Dobrar e encostar os 2 retângulos das asas junto ao corpo
            const foldSpeed = 1 - Math.exp(-10 * delta);

            leftInnerWing.position.x = THREE.MathUtils.lerp(leftInnerWing.position.x, 0.12, foldSpeed);
            rightInnerWing.position.x = THREE.MathUtils.lerp(rightInnerWing.position.x, -0.12, foldSpeed);

            leftInnerWing.rotation.x = THREE.MathUtils.lerp(leftInnerWing.rotation.x, 0.52, foldSpeed);
            rightInnerWing.rotation.x = THREE.MathUtils.lerp(rightInnerWing.rotation.x, 0.52, foldSpeed);

            leftInnerWing.rotation.y = THREE.MathUtils.lerp(leftInnerWing.rotation.y, 0.15, foldSpeed);
            rightInnerWing.rotation.y = THREE.MathUtils.lerp(rightInnerWing.rotation.y, -0.15, foldSpeed);

            leftInnerWing.rotation.z = THREE.MathUtils.lerp(leftInnerWing.rotation.z, -1.52, foldSpeed);
            rightInnerWing.rotation.z = THREE.MathUtils.lerp(rightInnerWing.rotation.z, 1.52, foldSpeed);

            leftOuterWing.rotation.y = THREE.MathUtils.lerp(leftOuterWing.rotation.y, -0.25, foldSpeed);
            rightOuterWing.rotation.y = THREE.MathUtils.lerp(rightOuterWing.rotation.y, 0.25, foldSpeed);

            leftOuterWing.rotation.z = THREE.MathUtils.lerp(leftOuterWing.rotation.z, -0.18, foldSpeed);
            rightOuterWing.rotation.z = THREE.MathUtils.lerp(rightOuterWing.rotation.z, 0.18, foldSpeed);
        } else {
            // Repor corpo e cabeça neutros durante o voo
            body.scale.set(0.85, 0.85, 1.35);
            body.position.z = 0;
            targetHeadTilt = 0;
            headGroup.rotation.z = THREE.MathUtils.lerp(headGroup.rotation.z, 0, 1 - Math.exp(-12 * delta));

            flightTime += delta;
            const t = Math.min(flightTime / flightDuration, 1);
            const ease = -(Math.cos(Math.PI * t) - 1) / 2;

            prevPos.copy(bird.position);

            if (state === 'FLYING_FORWARD') {
                const dest = perches[targetStop];
                const origin = perches[currentStop];

                if (dest.isBoardStop) {
                    desiredPos.lerpVectors(startPos, dest.pos, ease);
                    desiredPos.y += Math.sin(t * Math.PI) * 0.95;
                } else {
                    const currentT = THREE.MathUtils.lerp(startT, dest.t, ease);
                    const pathPt = path.getPointAt(currentT);
                    const tangent = path.getTangentAt(currentT).normalize();
                    const right = new THREE.Vector3().crossVectors(tangent, up).normalize();

                    const baseOffset = THREE.MathUtils.lerp(origin.side * 1.85, dest.side * 1.85, ease);
                    const inwardCurve = Math.sin(t * Math.PI) * (-origin.side * 0.75);

                    desiredPos.copy(pathPt).addScaledVector(right, baseOffset + inwardCurve);
                    desiredPos.y = 2.255 + Math.sin(t * Math.PI) * 1.15;
                }

                avoidedPos.copy(desiredPos);
                avoidTrees(avoidedPos, 0.6, true);
                const avoidWeight = Math.sin(t * Math.PI);
                bird.position.lerpVectors(desiredPos, avoidedPos, avoidWeight);

                if (progress > dest.t - 0.01 && targetStop < perches.length - 1) {
                    currentStop = targetStop;
                    startForwardFlight(targetStop + 1);
                }
            } else {
                bird.position.lerpVectors(startPos, endPos, ease);
                bird.position.y += Math.sin(t * Math.PI) * 0.8;
            }

            if (bird.position.distanceToSquared(prevPos) > 0.00001) {
                const dir = bird.position.clone().sub(prevPos);
                tempMatrix.lookAt(bird.position.clone().add(dir), bird.position, up);
                targetQuat.setFromRotationMatrix(tempMatrix);
                bird.quaternion.slerp(targetQuat, 1 - Math.exp(-12 * delta));
            }

            const landingBlend = t > 0.85 ? (t - 0.85) / 0.15 : 0;
            const flapSpeed = 22;
            const innerFlap = Math.sin(elapsedTime * flapSpeed) * 0.65 * (1 - landingBlend);
            const outerFlap = (-0.15 + Math.sin(elapsedTime * flapSpeed - 0.65) * 0.55) * (1 - landingBlend);

            leftInnerWing.position.x = THREE.MathUtils.lerp(0.10, 0.12, landingBlend);
            rightInnerWing.position.x = THREE.MathUtils.lerp(-0.10, -0.12, landingBlend);

            leftInnerWing.rotation.x = THREE.MathUtils.lerp(0, 0.52, landingBlend);
            rightInnerWing.rotation.x = THREE.MathUtils.lerp(0, 0.52, landingBlend);

            leftInnerWing.rotation.y = THREE.MathUtils.lerp(0, 0.15, landingBlend);
            rightInnerWing.rotation.y = THREE.MathUtils.lerp(0, -0.15, landingBlend);
            leftInnerWing.rotation.z = THREE.MathUtils.lerp(innerFlap, -1.52, landingBlend);
            rightInnerWing.rotation.z = THREE.MathUtils.lerp(-innerFlap, 1.52, landingBlend);

            leftOuterWing.rotation.y = THREE.MathUtils.lerp(0, -0.25, landingBlend);
            rightOuterWing.rotation.y = THREE.MathUtils.lerp(0, 0.25, landingBlend);
            leftOuterWing.rotation.z = THREE.MathUtils.lerp(outerFlap, -0.18, landingBlend);
            rightOuterWing.rotation.z = THREE.MathUtils.lerp(-outerFlap, 0.18, landingBlend);

            if (t >= 1) {
                if (state === 'FLYING_OUT') {
                    const spawnPoint = perches[targetStop].pos.clone().add(
                        new THREE.Vector3(perches[targetStop].side * 10, 5.5, 2)
                    );
                    bird.position.copy(spawnPoint);
                    state = 'FLYING_IN';
                    startPos.copy(spawnPoint);
                    endPos.copy(perches[targetStop].pos);
                    flightTime = 0;
                    flightDuration = 1.1;
                } else {
                    currentStop = targetStop;
                    state = 'PERCHED';
                }
            }
        }
    }

    return { update, perches };
}