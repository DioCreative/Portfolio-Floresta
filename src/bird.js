import * as THREE from 'three';

// Variáveis globais =====================================================================
const COLORS = {
    birdBody: 0xe66a3c, // Cor do corpo e cabeça
    birdWing: 0x2b3a42, // Cor das asas e cauda
    birdBeak: 0xf4c430, // Cor do bico
    birdEye:  0x111111, // Cor dos olhos
    branch:   0x4a3525, // Cor dos troncos e ramos
};

const STOP_CONFIGS = [
    { t: 0.06, side: 1,  backLimit: -1.0 }, // Ramo inicial (direita)
    { t: 0.30, side: -1, backLimit: 0.02 }, // Casinha 1 (esquerda)
    { t: 0.58, side: 1,  backLimit: 0.26 }, // Casinha 2 (direita)
    { t: 0.86, side: -1, backLimit: 0.54 }, // Casinha 3 (esquerda)
];

const BOARD_STOP_CONFIG = {
    t: 0.955,
    backLimit: 0.82,
};

const FLIGHT_CONFIG = {
    forwardDuration: 2.8,
    exitDuration: 1.0,
    enterDuration: 1.1,
    skyLoopDuration: 3.2,
    skyLoopHeight: 5.2,
    arcHeight: 1.15,
    boardArcHeight: 0.95,
    exitArcHeight: 0.8,
    treeAvoidMargin: 0.6,
    flapSpeed: 22,
};

const ANIM_CONFIG = {
    breathSpeed: 3,
    lookAtLerp: 8,
    flyTurnLerp: 12,
    wingFoldLerp: 10,
    headTiltLerp: 16,
};
// =======================================================================================

export function createBirdGuide(scene, path, obstacles = [], boardPerchPos = null) {
    // 1. Definir os pontos de paragem ao longo do trilho (partilhando geometrias)
    const perches = [];
    const branchMat = new THREE.MeshStandardMaterial({ color: COLORS.branch, roughness: 0.9 });
    const postGeo = new THREE.CylinderGeometry(0.12, 0.18, 2.8, 6);
    const branchGeo = new THREE.CylinderGeometry(0.04, 0.07, 1.1, 5);
    const up = new THREE.Vector3(0, 1, 0);

    STOP_CONFIGS.forEach((cfg) => {
        const point = path.getPointAt(cfg.t);
        const tangent = path.getTangentAt(cfg.t).normalize();
        const right = new THREE.Vector3().crossVectors(tangent, up).normalize();

        const trunkPos = point.clone().addScaledVector(right, cfg.side * 2.4);

        const post = new THREE.Mesh(postGeo, branchMat);
        post.position.set(trunkPos.x, 1.4, trunkPos.z);
        post.castShadow = true;
        scene.add(post);

        const branch = new THREE.Mesh(branchGeo, branchMat);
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
            t: BOARD_STOP_CONFIG.t,
            pos: boardPerchPos.clone(),
            side: 0,
            backLimit: BOARD_STOP_CONFIG.backLimit,
            isBoardStop: true,
        });
    }

    // 2. Construir o Pássaro Low-Poly
    const bird = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({ color: COLORS.birdBody, flatShading: true });
    const wingMat = new THREE.MeshStandardMaterial({ color: COLORS.birdWing, flatShading: true });
    const beakMat = new THREE.MeshStandardMaterial({ color: COLORS.birdBeak, flatShading: true });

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

    const eyeMat = new THREE.MeshStandardMaterial({ color: COLORS.birdEye, roughness: 0.2 });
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

    const leftInnerGeo = new THREE.BoxGeometry(0.14, 0.024, 0.13);
    leftInnerGeo.translate(0.07, 0, 0);

    const leftOuterGeo = new THREE.BoxGeometry(0.13, 0.02, 0.10);
    leftOuterGeo.translate(0.065, 0, -0.01);

    const rightInnerGeo = new THREE.BoxGeometry(0.14, 0.024, 0.13);
    rightInnerGeo.translate(-0.07, 0, 0);

    const rightOuterGeo = new THREE.BoxGeometry(0.13, 0.02, 0.10);
    rightOuterGeo.translate(-0.065, 0, -0.01);

    const leftInnerWing = new THREE.Mesh(leftInnerGeo, wingMat);
    leftInnerWing.position.set(0.12, 0.20, 0.01);
    leftInnerWing.rotation.set(0.52, 0.15, -1.52);
    bird.add(leftInnerWing);

    const leftOuterWing = new THREE.Mesh(leftOuterGeo, wingMat);
    leftOuterWing.position.set(0.14, 0, 0);
    leftOuterWing.rotation.set(0, -0.25, -0.18);
    leftInnerWing.add(leftOuterWing);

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

    // Malhas clicáveis do pássaro guia
    const clickableMeshes = [];
    bird.traverse((child) => {
        if (child.isMesh) {
            child.userData.isBirdGuide = true;
            clickableMeshes.push(child);
        }
    });

    // 3. Máquina de Estados e vetores reutilizáveis
    let state = 'PERCHED';
    let currentStop = 0;
    let targetStop = 0;

    let headTiltTimer = 1.6;
    let targetHeadTilt = 0;

    let flightTime = 0;
    let flightDuration = FLIGHT_CONFIG.forwardDuration;
    let startT = 0;

    const startPos = new THREE.Vector3();
    const endPos = new THREE.Vector3();
    const skyPeakPos = new THREE.Vector3();
    const prevPos = new THREE.Vector3();
    const screenPos = new THREE.Vector3();
    const desiredPos = new THREE.Vector3();
    const avoidedPos = new THREE.Vector3();
    const lookTargetPos = new THREE.Vector3();
    const flightDir = new THREE.Vector3();
    const flightLookTarget = new THREE.Vector3();
    const pathPt = new THREE.Vector3();
    const tangentVec = new THREE.Vector3();
    const rightVec = new THREE.Vector3();
    const tempMatrix = new THREE.Matrix4();
    const targetQuat = new THREE.Quaternion();

    function triggerSkyLoop() {
        if (state !== 'PERCHED') return false;
        state = 'SKY_LOOP';
        targetStop = currentStop;
        startPos.copy(perches[currentStop].pos);
        endPos.copy(perches[currentStop].pos);
        skyPeakPos.set(
            startPos.x + (perches[currentStop].side || 1) * 2.2,
            startPos.y + FLIGHT_CONFIG.skyLoopHeight,
            startPos.z - 2.5
        );
        flightTime = 0;
        flightDuration = FLIGHT_CONFIG.skyLoopDuration;
        return true;
    }

    function startForwardFlight(nextStopIndex) {
        state = 'FLYING_FORWARD';
        targetStop = nextStopIndex;
        startT = perches[currentStop].t;
        startPos.copy(bird.position);
        endPos.copy(perches[nextStopIndex].pos);
        flightTime = 0;
        flightDuration = FLIGHT_CONFIG.forwardDuration;
    }

    function startExitFlight(prevStopIndex) {
        state = 'FLYING_OUT';
        targetStop = prevStopIndex;
        startPos.copy(bird.position);
        endPos.copy(perches[currentStop].pos);
        endPos.x += perches[currentStop].side * 12;
        endPos.y += 7;
        endPos.z -= 3;
        flightTime = 0;
        flightDuration = FLIGHT_CONFIG.exitDuration;
    }

    function avoidTrees(pos, margin = FLIGHT_CONFIG.treeAvoidMargin, addLift = true) {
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
        if (state === 'PERCHED') {
            if (currentStop > 0 && progress < perches[currentStop].backLimit) {
                startExitFlight(currentStop - 1);
            } else if (currentStop < perches.length - 1 && progress > perches[currentStop].t - 0.04) {
                camera.updateMatrixWorld();
                screenPos.copy(perches[currentStop].pos).project(camera);
                if (Math.abs(screenPos.x) > 1.02 || screenPos.z > 1.0) {
                    startForwardFlight(currentStop + 1);
                }
            }
        }

        if (state === 'PERCHED') {
            bird.position.copy(perches[currentStop].pos);

            const breath = (Math.sin(elapsedTime * ANIM_CONFIG.breathSpeed) + 1) * 0.3;
            body.scale.set(
                0.85 + breath * 0.04,
                0.85 + breath * 0.03,
                1.35 + breath * 0.12
            );
            body.position.z = breath * 0.018;

            headTiltTimer -= delta;
            if (headTiltTimer <= 0) {
                if (targetHeadTilt !== 0 && Math.random() < 0.65) {
                    targetHeadTilt = 0;
                    headTiltTimer = 1.8 + Math.random() * 2.5;
                } else {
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
                1 - Math.exp(-ANIM_CONFIG.headTiltLerp * delta)
            );

            lookTargetPos.set(camera.position.x, bird.position.y, camera.position.z);
            tempMatrix.lookAt(lookTargetPos, bird.position, up);
            targetQuat.setFromRotationMatrix(tempMatrix);
            bird.quaternion.slerp(targetQuat, 1 - Math.exp(-ANIM_CONFIG.lookAtLerp * delta));

            const foldSpeed = 1 - Math.exp(-ANIM_CONFIG.wingFoldLerp * delta);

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
            body.scale.set(0.85, 0.85, 1.35);
            body.position.z = 0;
            targetHeadTilt = 0;
            headGroup.rotation.z = THREE.MathUtils.lerp(headGroup.rotation.z, 0, 1 - Math.exp(-12 * delta));

            flightTime += delta;
            const t = Math.min(flightTime / flightDuration, 1);
            const ease = -(Math.cos(Math.PI * t) - 1) / 2;
            const arcSin = Math.sin(t * Math.PI);

            prevPos.copy(bird.position);

            if (state === 'SKY_LOOP') {
                const arc = 4 * t * (1 - t);
                const lateralWave = Math.sin(t * Math.PI * 2) * 1.1;
                desiredPos.lerpVectors(startPos, skyPeakPos, arc);
                desiredPos.x += lateralWave;
                desiredPos.y = THREE.MathUtils.lerp(startPos.y, skyPeakPos.y, arc);
                bird.position.copy(desiredPos);
            } else if (state === 'FLYING_FORWARD') {
                const dest = perches[targetStop];
                const origin = perches[currentStop];

                if (dest.isBoardStop) {
                    desiredPos.lerpVectors(startPos, dest.pos, ease);
                    desiredPos.y += arcSin * FLIGHT_CONFIG.boardArcHeight;
                } else {
                    const currentT = THREE.MathUtils.lerp(startT, dest.t, ease);
                    path.getPointAt(currentT, pathPt);
                    path.getTangentAt(currentT, tangentVec).normalize();
                    rightVec.crossVectors(tangentVec, up).normalize();

                    const baseOffset = THREE.MathUtils.lerp(origin.side * 1.85, dest.side * 1.85, ease);
                    const inwardCurve = arcSin * (-origin.side * 0.75);

                    desiredPos.copy(pathPt).addScaledVector(rightVec, baseOffset + inwardCurve);
                    desiredPos.y = 2.255 + arcSin * FLIGHT_CONFIG.arcHeight;
                }

                avoidedPos.copy(desiredPos);
                avoidTrees(avoidedPos, FLIGHT_CONFIG.treeAvoidMargin, true);
                bird.position.lerpVectors(desiredPos, avoidedPos, arcSin);

                if (progress > dest.t - 0.01 && targetStop < perches.length - 1) {
                    currentStop = targetStop;
                    startForwardFlight(targetStop + 1);
                }
            } else if (state === 'FLYING_OUT' || state === 'FLYING_IN') {
                bird.position.lerpVectors(startPos, endPos, ease);
                bird.position.y += arcSin * FLIGHT_CONFIG.exitArcHeight;
            }

            if (bird.position.distanceToSquared(prevPos) > 0.00001) {
                flightDir.subVectors(bird.position, prevPos);
                flightLookTarget.addVectors(bird.position, flightDir);
                tempMatrix.lookAt(flightLookTarget, bird.position, up);
                targetQuat.setFromRotationMatrix(tempMatrix);
                bird.quaternion.slerp(targetQuat, 1 - Math.exp(-ANIM_CONFIG.flyTurnLerp * delta));
            }

            const landingBlend = t > 0.85 ? (t - 0.85) / 0.15 : 0;
            const innerFlap = Math.sin(elapsedTime * FLIGHT_CONFIG.flapSpeed) * 0.65 * (1 - landingBlend);
            const outerFlap = (-0.15 + Math.sin(elapsedTime * FLIGHT_CONFIG.flapSpeed - 0.65) * 0.55) * (1 - landingBlend);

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
                    startPos.copy(perches[targetStop].pos);
                    startPos.x += perches[targetStop].side * 10;
                    startPos.y += 5.5;
                    startPos.z += 2;
                    bird.position.copy(startPos);
                    state = 'FLYING_IN';
                    endPos.copy(perches[targetStop].pos);
                    flightTime = 0;
                    flightDuration = FLIGHT_CONFIG.enterDuration;
                } else {
                    currentStop = targetStop;
                    state = 'PERCHED';
                }
            }
        }
    }

    return { update, perches, clickableMeshes, triggerSkyLoop };
}