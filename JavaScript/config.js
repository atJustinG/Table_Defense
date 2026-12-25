//datei für Konstanten und einstellungen

//Table proportions in tiles
export const TILE_ROW = 10;

//tile columns for the game portion
export const TILE_COL_GAME = 20;

//tile portion for the ui
export const TILE_COL_UI = Math.round(TILE_COL_GAME/5);

//tile for the complete table 1/6 board is 1/5th playspace
export const TILE_COL = TILE_COL_GAME+TILE_COL_UI;
export const BOARD_HEIGHT = 1;

//tile proportions in desktop mode(meter)
export const TILE_SCOPE_DESKTOP = 0.06;

//tile proportions for cariable mr tables
export const MIN_TILE_SCOPE = null;
export const MAX_TILE_SCOPE = null;

//tower size in tiles 
export const TOWER_SIZE = 1;

//each tower need to be apart in x tiles
export const TOWER_POSITION_CHECK = 3;

//player hp
export const PLAYER_HP = 100;
//starting gold only round 1
export const START_GOLD = 100;

//enemy hp
export const ENEMY_HP = 100;

//Attacks per second
export const TOWER_AS = 1.00;



