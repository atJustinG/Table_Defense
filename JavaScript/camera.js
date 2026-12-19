//baut Camera unds Camera Controls ein

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';


export const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

camera.position.set(-5, 6, 0);
camera.lookAt(0,0,0);
