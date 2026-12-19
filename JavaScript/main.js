import * as THREE from 'three';
import { camera } from './camera.js';
import { renderer } from './scene.js';
import { scene } from './scene.js';


renderer.setAnimationLoop(renderer.render(scene, camera));



