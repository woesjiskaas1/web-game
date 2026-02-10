import { levelCursor } from '../levels/level1.js';

export function initGame() {
    let currentLevelIndex = 8

    const game = {
        width: window.innerWidth,
        height: window.innerHeight,
        cursor: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
        follower: {
            x: 200,
            y: 370,
            width: 1,
            height: 1,
            drawWidth: 75,
            drawHeight: 75,
            vx: 0,
            vy: 0,
            frame: 0,
            stopSpeed: 1000,
            alive: true,
            facing: 1
        },
        ropeLength: 150,
        maxSpeed: 5,
        acceleration: 0.1,
        respawnX: 200,
        respawnY: 370,
        steakSpreadX: 0.5,
        steakSpreadY: 0.5,
        shakeTime: 0,
        shakeDuration: 300,
        shakeStrength: 1,
        snapDistaance: 20
    };

    // ----------------------------- Assets -----------------------------
    const followerImages = [new Image(), new Image()];
    followerImages[0].src = './src/scenes/sprites/walking1.png';
    followerImages[1].src = './src/scenes/sprites/walking2.png';

    const grassImage = new Image(); grassImage.src = './src/scenes/sprites/grass.jpg';
    const waterImage = new Image(); waterImage.src = './src/scenes/sprites/water.png';
    const rockyImage = new Image(); rockyImage.src = './src/scenes/sprites/rocky.png';
    const ropeImage = new Image(); ropeImage.src = './src/scenes/sprites/rope.png';
    const steakImage = new Image(); steakImage.src = './src/scenes/sprites/steak.png';
    const lavaImage = new Image(); lavaImage.src = './src/scenes/sprites/lava.png';
    const woodImage = new Image(); woodImage.src = './src/scenes/sprites/wood.jpg';
    const brickImage = new Image(); brickImage.src = './src/scenes/sprites/brickwall.png';
    const borderGrassImage = new Image(); borderGrassImage.src = './src/scenes/sprites/border_grass.png';
    const borderLavaImage = new Image(); borderLavaImage.src = './src/scenes/sprites/border_lava.png';
    const borderWaterImage = new Image(); borderWaterImage.src = './src/scenes/sprites/border_water.png';

    // ----------------------------- checking -----------------------------
    let brickLoaded = false;
    brickImage.onload = () => brickLoaded = true;
    brickImage.onerror = () => console.error("Failed to load brickwall.jpg");
    // ----------------------------- Canvas -----------------------------
    const canvas = document.createElement('canvas');
    canvas.width = game.width;
    canvas.height = game.height;
    document.getElementById("container").appendChild(canvas);
    const ctx = canvas.getContext('2d');

    // ----------------------------- Utils -----------------------------
    const distance = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);
    const rectOverlap = (a, b) =>
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y;

    // ----------------------------- Game State -----------------------------
    let greyBlock = null;
    let draggingGold = false;
    let dragOffset = { x: 0, y: 0 };
    let snapDistance = game.snapDistaance;
    let walkable = [];
    let walls = [];
    let lethal = [];
    let borders = [];
    let goldBlock;
    let borderLethalMode = false;
    let bridges = [];
    let steaks = [];

    // ----------------------------- Mouse/click Handling -----------------------------
    window.addEventListener('mousemove', e => {
        game.cursor.x = e.clientX;
        game.cursor.y = e.clientY;

        const hoveringBridge = bridges.some(b =>
            e.clientX >= b.x && e.clientX <= b.x + b.width &&
            e.clientY >= b.y && e.clientY <= b.y + b.height
        );

        const hoveringBrickWall = walls.some(w =>
            w.color === 'black' &&
            e.clientX >= w.x && e.clientX <= w.x + w.width &&
            e.clientY >= w.y && e.clientY <= w.y + w.height
        );

        if (hoveringBrickWall) {
            canvas.style.cursor = 'pointer';
        } else if (hoveringBridge) {
            canvas.style.cursor = 'pointer';
        } else {
            canvas.style.cursor = 'default';
        }
    });


    canvas.addEventListener('click', e => {
        const clickX = e.clientX;
        const clickY = e.clientY;

        bridges.forEach(bridge => {
            const isClicked = clickX >= bridge.x && clickX <= bridge.x + bridge.width &&
                clickY >= bridge.y && clickY <= bridge.y + bridge.height;
            const playerOnBridge = rectOverlap(game.follower, bridge);

            if (isClicked && !playerOnBridge) {
                bridge.state = bridge.state === 'open' ? 'closed' : 'open';
            }
        });
    });

    canvas.addEventListener('dblclick', e => {
        const clickX = e.clientX;
        const clickY = e.clientY;

        // Only iterate over walls
        walls.forEach((wall, index) => {
            const clicked = clickX >= wall.x && clickX <= wall.x + wall.width &&
                clickY >= wall.y && clickY <= wall.y + wall.height;

            if (clicked && wall.color === 'black') {
                // Spawn particles at wall center
                for (let i = 0; i < 20; i++) {
                    steaks.push({
                        x: wall.x + wall.width / 2,
                        y: wall.y + wall.height / 2,
                        vx: (Math.random() - 0.5) * 5,
                        vy: (Math.random() - 0.5) * 5,
                        size: 5 + Math.random() * 5,
                        life: 1000
                    });
                }

                // Remove wall from collision only
                walls.splice(index, 1);

                // Also remove from mapBlocks so it's not drawn
                game.mapBlocks = game.mapBlocks.filter(b => b !== wall);
            }
        });
    });

    canvas.addEventListener('mousedown', e => {
        if (!goldBlock) return;

        const mx = e.clientX;
        const my = e.clientY;

        const overGold =
            mx >= goldBlock.x &&
            mx <= goldBlock.x + goldBlock.width &&
            my >= goldBlock.y &&
            my <= goldBlock.y + goldBlock.height;

        if (overGold) {
            draggingGold = true;
            dragOffset.x = mx - goldBlock.x;
            dragOffset.y = my - goldBlock.y;
            canvas.style.cursor = 'grabbing';
        }
    });

    canvas.addEventListener('mousemove', e => {
        // -------------------- Dragging logic --------------------
        if (draggingGold && goldBlock && greyBlock) {
            let nextX = e.clientX - dragOffset.x;
            let nextY = e.clientY - dragOffset.y;

            const nextRect = { x: nextX, y: nextY, width: goldBlock.width, height: goldBlock.height };

            if (!walls.some(w => rectOverlap(nextRect, w))) {
                // Snapping logic
                const greyCenterX = greyBlock.x + greyBlock.width / 2 - goldBlock.width / 2;
                const greyCenterY = greyBlock.y + greyBlock.height / 2 - goldBlock.height / 2;
                if (Math.abs(nextX - greyCenterX) < snapDistance && Math.abs(nextY - greyCenterY) < snapDistance) {
                    nextX = greyCenterX;
                    nextY = greyCenterY;
                }
                goldBlock.x = nextX;
                goldBlock.y = nextY;
            }

            canvas.style.cursor = 'grabbing';
            return; // skip hover logic while dragging
        }

        // -------------------- Hover detection --------------------
    });



    window.addEventListener('mouseup', () => {
        draggingGold = false;
        canvas.style.cursor = 'default';
    });


    // ----------------------------- Level Handling -----------------------------
    let backgroundBlock = null;

    function loadLevel(index) {
        const level = levelCursor[index];


        backgroundBlock = level.find(b => !b.borders && b.x === 0 && b.y === 0);

        game.mapBlocks = level.filter(b => b !== backgroundBlock);

        lethal = [];

        borderLethalMode = level.some(b => b.color === 'darkred');
        walkable = level.filter(b => b.color === 'darkgreen'); // grass platforms
        walls = level.filter(b => b.color === 'black');
        greyBlock = level.find(b => b.color === 'grey');
        goldBlock = level.find(b => b.color === 'gold');

        // Bridges
        bridges = level.filter(b => b.color === 'brown').map(b => ({
            x: b.x,
            y: b.y,
            width: b.width,
            height: b.height,
            state: b.state || 'open',
            animProgress: 0,
            animSpeed: 0.05,
            original: b,
            retract: b.retract || 'top'
        }));
        border(level);

        // Adjust game mechanics for darkred levels
        if (borderLethalMode) {
            game.steakSpreadX = 6;
            game.steakSpreadY = 6;
            game.ropeLength = 75;
        } else {
            game.steakSpreadX = 0.5;
            game.steakSpreadY = 0.5;
            game.ropeLength = 200;
        }

        respawnFollower();
    }

    function border(level) {
        borders = [];
        level.forEach(b => {
            // Include both darkgreen and darkblue tiles for borders
            if (
                (b.color !== 'darkgreen' &&
                    b.color !== 'darkblue' &&
                    b.color !== 'black') ||
                !b.borders
            ) return;
            const { x, y, width, height, borders: br } = b;
            const thickness = 8;

            if (br.top?.solid) borders.push({ x, y: y - thickness, width, height: thickness });
            if (br.bottom?.solid) borders.push({ x, y: y + height, width, height: thickness });
            if (br.left?.solid) borders.push({ x: x - thickness, y, width: thickness, height });
            if (br.right?.solid) borders.push({ x: x + width, y, width: thickness, height });
        });
    }

    // ----------------------------- drawing edge -----------------------------

    function drawDitheredEdge(ctx, x, y, w, h, direction, density = 0.5) {
        ctx.fillStyle = ctx.createPattern(rockyImage, 'repeat');

        for (let i = 0; i < w; i++) {
            for (let j = 0; j < h; j++) {
                if (Math.random() > density) continue;

                let px = x + i;
                let py = y + j;

                ctx.fillRect(px, py, 1, 1);
            }
        }
    }

    function goldIsOnGrey() {
        if (!goldBlock || !greyBlock) return false;
        return rectOverlap(goldBlock, greyBlock);
    }






    function respawnFollower() {
        const f = game.follower;
        f.x = game.respawnX;
        f.y = game.respawnY;
        f.vx = 0;
        f.vy = 0;
        f.frame = 0;
        f.alive = true;
        steaks = [];
    }

    // ----------------------------- Game Loop -----------------------------
    let lastTime = 0;

    function loop(timestamp) {
        const f = game.follower;
        ctx.clearRect(0, 0, game.width, game.height);
        ctx.save();

        // Screen shake
        if (game.shakeTime > 0) {
            game.shakeTime -= 16;
            const dx = (Math.random() - 0.5) * game.shakeStrength;
            const dy = (Math.random() - 0.5) * game.shakeStrength;
            ctx.translate(dx, dy);
        }

        // Animate bridges
        bridges.forEach(b => {
            if (b.state === 'closed' && b.animProgress < 1) b.animProgress += b.animSpeed;
            else if (b.state === 'open' && b.animProgress > 0) b.animProgress -= b.animSpeed;

            if (b.animProgress > 1) b.animProgress = 1;
            if (b.animProgress < 0) b.animProgress = 0;

            const isWalkable = b.animProgress < 1;
            if (isWalkable && !walkable.includes(b)) walkable.push(b);
            if (!isWalkable && walkable.includes(b)) walkable = walkable.filter(w => w !== b);
        });
        // ----------------------------- Background -----------------------------
        if (backgroundBlock) {
            let bgImage = null;

            if (backgroundBlock.color === 'darkblue') bgImage = waterImage;
            if (backgroundBlock.color === 'darkred') bgImage = lavaImage;
            if (backgroundBlock.color === 'darkgreen') bgImage = grassImage;

            if (bgImage && bgImage.complete) {
                ctx.fillStyle = ctx.createPattern(bgImage, 'repeat');
            } else {
                ctx.fillStyle = backgroundBlock.color;
            }

            ctx.fillRect(0, 0, game.width, game.height);
        }

        // Draw map + bridges
        game.mapBlocks.forEach(b => {
            const bridge = bridges.find(br => br.original === b);
            if (bridge) {
                let drawX = bridge.x, drawY = bridge.y, drawWidth = bridge.width, drawHeight = bridge.height;
                switch (bridge.retract) {
                    case "top":
                        drawY += bridge.animProgress * bridge.height;
                        drawHeight *= (1 - bridge.animProgress);
                        break;
                    case "bottom":
                        drawHeight *= (1 - bridge.animProgress);
                        break;
                    case "left":
                        drawX += bridge.animProgress * bridge.width;
                        drawWidth *= (1 - bridge.animProgress);
                        break;
                    case "right":
                        drawWidth *= (1 - bridge.animProgress);
                        break;
                }
                ctx.fillStyle = woodImage.complete ? ctx.createPattern(woodImage, 'repeat') :
                    bridge.state === 'closed' ? "darkred" : "saddlebrown";
                ctx.fillRect(drawX, drawY, drawWidth, drawHeight);
            } else if (b.color === 'darkgreen' && grassImage.complete) {
                ctx.fillStyle = ctx.createPattern(grassImage, 'repeat');
                ctx.fillRect(b.x, b.y, b.width, b.height);
            } else if (b.color === 'darkblue' && waterImage.complete) {
                ctx.fillStyle = ctx.createPattern(waterImage, 'repeat');
                ctx.fillRect(b.x, b.y, b.width, b.height);
            } else if (b.color === 'darkred' && lavaImage.complete) {
                ctx.fillStyle = ctx.createPattern(lavaImage, 'repeat');
                ctx.fillRect(b.x, b.y, b.width, b.height);
            } else if (b.color === 'black') {
                if (brickLoaded) {
                    ctx.drawImage(brickImage, b.x, b.y, b.width, b.height); // full image
                } else {
                    ctx.fillStyle = 'black';
                    ctx.fillRect(b.x, b.y, b.width, b.height);
                }
            } else {
                ctx.fillStyle = b.color;
                ctx.fillRect(b.x, b.y, b.width, b.height);
            }


        });
        if (goldBlock) {
            if (goldIsOnGrey()) {
                ctx.save();
                ctx.shadowColor = 'gold';
                ctx.shadowBlur = 20;
            }

            ctx.fillStyle = 'gold';
            ctx.fillRect(
                goldBlock.x,
                goldBlock.y,
                goldBlock.width,
                goldBlock.height
            );

            ctx.restore();
        }


        // ----------------------------- Borders -----------------------------
        borders.forEach(border => {
            // Find underlying block
            const underlyingBlock = game.mapBlocks.find(b =>
                border.x + border.width > b.x &&
                border.x < b.x + b.width &&
                border.y + border.height > b.y &&
                border.y < b.y + b.height
            );

            // Skip drawing if lava
            if (underlyingBlock && underlyingBlock.color === 'darkred') return;

            // 1️⃣ Draw solid rocky border
            if (rockyImage.complete) {
                ctx.fillStyle = ctx.createPattern(rockyImage, 'repeat');
            } else {
                ctx.fillStyle = 'gray';
            }
            ctx.fillRect(border.x, border.y, border.width, border.height);

            // 2️⃣ Draw dithered INNER edge (pixel blend)
            const thickness = 3;

            // Top edge
            drawDitheredEdge(
                ctx,
                border.x,
                border.y + border.height - thickness,
                border.width,
                thickness,
                0.55
            );

            // Bottom edge
            drawDitheredEdge(
                ctx,
                border.x,
                border.y,
                border.width,
                thickness,
                0.55
            );

            // Left edge
            drawDitheredEdge(
                ctx,
                border.x + border.width - thickness,
                border.y,
                thickness,
                border.height,
                0.55
            );

            // Right edge
            drawDitheredEdge(
                ctx,
                border.x,
                border.y,
                thickness,
                border.height,
                0.55
            );
        });
        ctx.imageSmoothingEnabled = false;


        // ----------------------------- Follower Movement -----------------------------
        const fCX = f.x + f.width / 2;
        const fCY = f.y + f.height / 2;
        const dist = distance(fCX, fCY, game.cursor.x, game.cursor.y);
        let moving = false;

        // ---- angle ----
        if (game.cursor.x < fCX) {
            f.facing = -1;
        } else {
            f.facing = 1;
        };
        if (moving) {
            f.facing = game.cursor.x < fCX ? -1 : 1;
        };

        if (f.alive && dist <= game.ropeLength) {
            const targetX = game.cursor.x - f.width / 2;
            const targetY = game.cursor.y - f.height / 2;
            f.vx += (targetX - f.x - f.vx) * game.acceleration;
            f.vy += (targetY - f.y - f.vy) * game.acceleration;

            const slow = Math.min(1, dist / f.stopSpeed);
            f.vx *= slow;
            f.vy *= slow;

            const speed = Math.hypot(f.vx, f.vy);
            if (speed > game.maxSpeed) {
                f.vx = (f.vx / speed) * game.maxSpeed;
                f.vy = (f.vy / speed) * game.maxSpeed;
            }

            const canMoveTo = (x, y) => {
                const nextRect = { x, y, width: f.width, height: f.height };

                // ❌ Blocked by walls (INCLUDING brick walls)
                if (walls.some(w => rectOverlap(nextRect, w))) return false;

                // ✅ Must be on walkable ground
                return walkable.some(w => rectOverlap(nextRect, w));
            };
            const nextX = f.x + f.vx;
            const nextY = f.y + f.vy;

            if (canMoveTo(nextX, f.y)) f.x = nextX; else f.vx = 0;
            if (canMoveTo(f.x, nextY)) f.y = nextY; else f.vy = 0;

            moving = Math.abs(f.vx) > 0.01 || Math.abs(f.vy) > 0.01;

            if (moving && timestamp - lastTime > 200) {
                f.frame = (f.frame + 1) % followerImages.length;
                lastTime = timestamp;
            } else if (!moving) f.frame = 0;
        } else {
            f.vx = 0; f.vy = 0;
        }

        // ----------------------------- Lethal Border Check -----------------------------
        if (borderLethalMode) {
            const touchingBorder = borders.some(b => rectOverlap(f, b));
            if (touchingBorder) {
                f.alive = false;
                game.shakeTime = game.shakeDuration;

                // Spawn 3 steaks, smaller spread
                for (let i = 0; i < 3; i++) {
                    steaks.push({
                        x: f.x,
                        y: f.y,
                        vx: (Math.random() - 0.5) * game.steakSpreadX * 0.6,
                        vy: (Math.random() - 0.5) * game.steakSpreadY * 0.6,
                        size: 20 + Math.random() * 10,
                        life: 2000
                    });
                }

                setTimeout(respawnFollower, 2000);
            }
        }
        if (f.alive) {
            const img = followerImages[f.frame];

            ctx.save();

            ctx.translate(fCX, fCY);

            ctx.scale(f.facing, 1);

            ctx.drawImage(
                img,
                -f.drawWidth / 2,
                -f.drawHeight / 2,
                f.drawWidth,
                f.drawHeight
            );

            ctx.restore();
        }




        // ----------------------------- Rope -----------------------------
        if (dist <= game.ropeLength && ropeImage.complete) {
            const seg = 20;
            const dx = (game.cursor.x - fCX) / seg;
            const dy = (game.cursor.y - fCY) / seg;
            for (let i = 0; i < seg; i++) {
                ctx.save();
                ctx.translate(fCX + dx * i, fCY + dy * i);
                ctx.rotate(Math.atan2(dy, dx));
                ctx.fillStyle = ctx.createPattern(ropeImage, 'repeat');
                ctx.fillRect(0, -2, Math.hypot(dx, dy), 4);
                ctx.restore();
            }
        }

        // ctx.beginPath();
        // ctx.strokeStyle = 'yellow';
        // ctx.lineWidth = 2;
        // ctx.arc(fCX, fCY, game.ropeLength, 0, Math.PI * 2);
        // ctx.stroke();

        // ----------------------------- Steaks -----------------------------
        steaks.forEach(s => {
            s.x += s.vx;
            s.y += s.vy;
            s.life -= 16;
            ctx.drawImage(steakImage, s.x - s.size / 2, s.y - s.size / 2, s.size, s.size);
        });
        steaks = steaks.filter(s => s.life > 0);

        // ----------------------------- Gold Block -----------------------------

        if (
            (goldBlock &&
                rectOverlap(game.follower, goldBlock) &&
                goldIsOnGrey() &&
                game.follower.alive) ||
            (rectOverlap(game.follower, goldBlock) &&
                greyBlock === undefined)
        ) {
            alert('Level Completed!');
            currentLevelIndex++;
            if (currentLevelIndex < levelCursor.length) loadLevel(currentLevelIndex);
            else {
                document.getElementById("container").remove();
                return;
            }
        }




        ctx.restore(); // <-- reset alle translate / shake

        // ----------------------------- HUD (ALTIJD LAATST) -----------------------------
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0); // 🔑 reset ALLE transforms

        ctx.font = '20px Arial';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'top';

        // achtergrond zodat je 'm altijd ziet
        const text = `Level ${currentLevelIndex + 1} / ${levelCursor.length}`;
        const padding = 8;
        const metrics = ctx.measureText(text);

        ctx.fillStyle = 'rgba(0,0,0,0.6)';
        ctx.fillRect(
            game.width - metrics.width - 20 - padding * 2,
            12,
            metrics.width + padding * 2,
            28
        );

        ctx.fillStyle = 'white';
        ctx.fillText(text, game.width - 20 - padding, 16);

        ctx.restore();

        requestAnimationFrame(loop);

    }

    // ----------------------------- Start Game -----------------------------
    loadLevel(currentLevelIndex);

    let loaded = 0;
    followerImages.forEach(img => img.onload = () => {
        loaded++;
        if (loaded === followerImages.length) requestAnimationFrame(loop);
    });
}
