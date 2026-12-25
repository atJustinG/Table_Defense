import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CAMERA } from './camera.js';
import { RENDERER } from './scene.js';
import { SCENE } from './scene.js';
import { GROUP } from './board.js';

SCENE.add(GROUP);

function animate(){
    RENDERER.render(SCENE, CAMERA);
}

RENDERER.setAnimationLoop(animate);



