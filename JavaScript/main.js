import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { camera } from './camera.js';
import { renderer } from './scene.js';
import { scene } from './scene.js';
import { group } from './board.js';

scene.add(group);

function animate(){
    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);



