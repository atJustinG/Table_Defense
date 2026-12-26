//baut Camera unds Camera Controls ein

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
    TILE_ROW,
    TILE_SCOPE_DESKTOP,
    TILE_COL_GAME
} from './config.js';


export const CAMERA = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

CAMERA.position.set(-0.7, 0.72, 0);
CAMERA.lookAt(0,0,0);

export function setupControls(domElement){
    const controls = new OrbitControls(CAMERA, domElement);

    controls.target = new THREE.Vector3(0,0,0);
    controls.minDistance = 0.5;
    controls.maxDistance = 2;
    controls.maxPolarAngle = Math.PI/2;

    controls.screenSpacePanning = false;

    controls.addEventListener('change', function(){
        const copyZeroPosition = controls.target.clone();
        
        const zMargin = THREE.MathUtils.clamp(controls.target.z, ((TILE_COL_GAME * TILE_SCOPE_DESKTOP) * 0.5) * -1, (TILE_COL_GAME * TILE_SCOPE_DESKTOP) * 0.5);
        const xMargin = THREE.MathUtils.clamp(controls.target.x, ((TILE_ROW * TILE_SCOPE_DESKTOP) * 0.5) * -1, (TILE_ROW * TILE_SCOPE_DESKTOP) * 0.5);

        controls.target.z = zMargin;
        controls.target.x = xMargin;
        
        CAMERA.position.add(new THREE.Vector3(xMargin, 0, zMargin)).sub(copyZeroPosition);
        
        
    });

    return controls;
}