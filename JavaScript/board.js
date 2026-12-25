//baut das Spielfeld auf dem das Spiel stattfindet, startpunkt der gegner ist ein positiver x wert während der spieler punkt eine negativer x wert sein muss

import * as THREE from 'three';
import {
    TILE_ROW,
    TILE_COL,
    TILE_COL_GAME,
    TILE_SCOPE_DESKTOP,
    BOARD_HEIGHT,
} from './config.js';

const tischVerrschiebungAufNull = BOARD_HEIGHT/2*-1;
const tischGeometry = new THREE.BoxGeometry(TILE_ROW, BOARD_HEIGHT, TILE_COL_GAME);

const tischMesh = new THREE.MeshStandardMaterial({color: 0xffffff});
const tisch = new THREE.Mesh(tischGeometry, tischMesh);
tisch.position.set(0, tischVerrschiebungAufNull, 0);


export const GROUP = new THREE.Group();

GROUP.scale.setScalar(TILE_SCOPE_DESKTOP);

    


GROUP.add(tisch);
