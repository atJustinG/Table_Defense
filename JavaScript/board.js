//baut das Spielfeld auf dem das Spiel stattfindet, startpunkt der gegner ist ein negativer x wert während der spieler punkt eine positiver x wert sein muss

import * as THREE from 'three';


const kachelMasse = 0.06;
const tischLaenge = 1.8;
const tischBreite = 6;
const tischHoehe = 0.5;
const tischVerrschiebungAufNull = tischHoehe/2*-1;
const tischGeometry = new THREE.BoxGeometry(tischLaenge, tischHoehe, tischBreite);

const tischMesh = new THREE.MeshStandardMaterial({color: 0xffffff});
const tisch = new THREE.Mesh(tischGeometry, tischMesh);
tisch.position.set(0, tischVerrschiebungAufNull, 0);
export const GROUP = new THREE.Group();


GROUP.add(tisch);
