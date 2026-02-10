// src/components/player.js
import { game } from '../kaplay.js';

export function placeBlock() {
    const newBlock = {
        x: game.cursor.x - 25,
        y: game.cursor.y - 25,
        width: 50,
        height: 50,
        color: 'red'
    };

    game.blocks.push(newBlock);
}
