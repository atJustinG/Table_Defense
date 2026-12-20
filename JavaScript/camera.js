//baut Camera unds Camera Controls ein

import * as THREE from 'three';



export const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

camera.position.set(-1.6, 1.5, 0);
camera.lookAt(0,0,0);
