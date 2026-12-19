//rendert die Szene und das Licht

import * as THREE from 'three';

export const scene =  new THREE.Scene();
const globalLight = new THREE.HemisphereLight(0xffffbb, 0x080820, 1);
const dirLight = new THREE.DirectionalLight(0xffffff, 0.5);
export const renderer = new THREE.WebGLRenderer({antialias: true});

scene.background = new THREE.Color("blue");
dirLight.position.set(-5, 5, 0);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio , 2));
scene.add(globalLight);
scene.add(dirLight);
document.body.appendChild(renderer.domElement);
