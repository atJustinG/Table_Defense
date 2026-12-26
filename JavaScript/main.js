import * as THREE from 'three';
import { CAMERA, setupControls } from './camera.js';
import { RENDERER } from './scene.js';
import { SCENE } from './scene.js';
import { GROUP } from './board.js';

SCENE.add(GROUP);

function animate(){
    RENDERER.render(SCENE, CAMERA);
}

const camera = setupControls(RENDERER.domElement);
RENDERER.setAnimationLoop(animate);



