//rendert die Szene und das Licht

import * as THREE from 'three';

export const SCENE =  new THREE.Scene();
const globalLight = new THREE.HemisphereLight(0xffffbb, 0x080820, 1);
const dirLight = new THREE.DirectionalLight(0xffffff, 0.5);
export const RENDERER = new THREE.WebGLRenderer({antialias: true});

SCENE.background = new THREE.Color("blue");
dirLight.position.set(-5, 5, 0);
RENDERER.setSize(window.innerWidth, window.innerHeight);
RENDERER.setPixelRatio(Math.min(window.devicePixelRatio , 2));
SCENE.add(globalLight);
SCENE.add(dirLight);
document.body.appendChild(RENDERER.domElement);
