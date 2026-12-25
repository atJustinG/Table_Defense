//baut Camera unds Camera Controls ein

import * as THREE from 'three';



export const CAMERA = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

CAMERA.position.set(-0.7, 0.72, 0);
CAMERA.lookAt(0,0,0);
