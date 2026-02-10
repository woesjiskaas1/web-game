export const levelCursor = [
    [
        // Background (no borders)
        { x: 0, y: 0, width: 1200, height: 800, color: "darkblue" },
        // Main platform
        {
            x: 100,
            y: 300,
            width: 650,
            height: 200,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: true },
                bottom: { solid: true },
                left: { solid: true },
            },
        },
        { x: 650, y: 375, width: 50, height: 50, color: "gold" },
    ],
    [
        // Background
        { x: 0, y: 0, width: 1200, height: 800, color: "darkblue" },
        // Left small platform
        {
            x: 100,
            y: 350,
            width: 150,
            height: 100,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                left: { solid: true },
                bottom: { solid: true },
                right: { solid: false },
            },
        },
        // Center large platform
        {
            x: 250,
            y: 450,
            width: 400,
            height: 150,
            color: "darkgreen",
            borders: {
                top: { solid: false },
                left: { solid: true },
                bottom: { solid: true },
                right: { solid: false },
            },
        },
        {
            x: 250,
            y: 350,
            width: 400,
            height: 100,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                left: { solid: false },
                bottom: { solid: false },
                right: { solid: false },
            },
        },
        // Vertical connector
        {
            x: 650,
            y: 350,
            width: 100,
            height: 150,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                left: { solid: false },
                right: { solid: true },
                bottom: { solid: false }, // connects to block below
            },
        },
        // Horizontal platform
        {
            x: 750,
            y: 500,
            width: 300,
            height: 100,
            color: "darkgreen",
            borders: {
                top: { solid: true }, // connected to block above
                left: { solid: false },
                right: { solid: false },
                bottom: { solid: true },
            },
        },
        {
            x: 650,
            y: 500,
            width: 100,
            height: 100,
            color: "darkgreen",
            borders: {
                top: { solid: false }, // connected to block above
                left: { solid: false },
                right: { solid: false },
                bottom: { solid: true },
            },
        },
        // Right block
        {
            x: 1050,
            y: 500,
            width: 100,
            height: 100,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                left: { solid: false },
                right: { solid: true },
                bottom: { solid: true },
            },
        },
        // Goal (no borders)
        { x: 1075, y: 525, width: 50, height: 50, color: "gold" },
    ],
    [
        // Background
        { x: 0, y: 0, width: 1200, height: 800, color: "darkblue" },
        // Left small platform
        {
            x: 100,
            y: 350,
            width: 150,
            height: 100,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                left: { solid: true },
                bottom: { solid: true },
                right: { solid: false },
            },
        },
        {
            x: 250,
            y: 350,
            width: 150,
            height: 100,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                left: { solid: false },
                bottom: { solid: false },
                right: { solid: true },
            },
        },
        {
            x: 250,
            y: 450,
            width: 150,
            height: 200,
            color: "darkgreen",
            borders: {
                top: { solid: false },
                left: { solid: true },
                bottom: { solid: false },
                right: { solid: true },
            },
        },
        {
            x: 250,
            y: 650,
            width: 150,
            height: 100,
            color: "darkgreen",
            borders: {
                top: { solid: false },
                left: { solid: true },
                bottom: { solid: true },
                right: { solid: false },
            },
        },
        {
            x: 400,
            y: 650,
            width: 300,
            height: 100,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                left: { solid: false },
                bottom: { solid: true },
                right: { solid: false },
            },
        },
        {
            x: 700,
            y: 650,
            width: 100,
            height: 100,
            color: "darkgreen",
            borders: {
                top: { solid: false },
                left: { solid: false },
                bottom: { solid: true },
                right: { solid: true },
            },
        },
        {
            x: 700,
            y: 150,
            width: 100,
            height: 500,
            color: "darkgreen",
            borders: {
                top: { solid: false },
                left: { solid: true },
                bottom: { solid: false },
                right: { solid: true },
            },
        },
        {
            x: 700,
            y: 50,
            width: 100,
            height: 100,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                left: { solid: false },
                bottom: { solid: false },
                right: { solid: true },
            },
        },
        {
            x: 200,
            y: 50,
            width: 500,
            height: 100,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                left: { solid: false },
                bottom: { solid: true },
                right: { solid: false },
            },
        },
        {
            x: 50,
            y: 50,
            width: 150,
            height: 100,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                left: { solid: true },
                bottom: { solid: true },
                right: { solid: false },
            },
        },
        { x: 75, y: 75, width: 50, height: 50, color: "gold" },
    ],
    [
        // Background (no borders)
        { x: 0, y: 0, width: 1200, height: 800, color: "darkblue" },
        // Main platform
        {
            x: 100,
            y: 300,
            width: 200,
            height: 200,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: false },
                bottom: { solid: true },
                left: { solid: true },
            },
        },
        {
            x: 300,
            y: 300,
            width: 200,
            height: 200,
            color: "brown",
            borders: {
                top: { solid: true },
                right: { solid: true },
                bottom: { solid: false },
                left: { solid: true },
            },
            retract: "right"
        },
        {
            x: 500,
            y: 300,
            width: 300,
            height: 200,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: true },
                bottom: { solid: true },
                left: { solid: false },
            },
        },
        { x: 650, y: 375, width: 50, height: 50, color: "gold" }
    ],
    [
        // Background (no borders)
        { x: 0, y: 0, width: 1200, height: 800, color: "darkblue" },
        // Main platform
        {
            x: 100,
            y: 300,
            width: 200,
            height: 200,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: true },
                bottom: { solid: false },
                left: { solid: true },
            },
        },
        {
            x: 100,
            y: 500,
            width: 200,
            height: 100,
            color: "darkgreen",
            borders: {
                top: { solid: false },
                right: { solid: true },
                bottom: { solid: false },
                left: { solid: true },
            },
        },
        {
            x: 100,
            y: 600,
            width: 200,
            height: 150,
            color: "darkgreen",
            borders: {
                top: { solid: false },
                right: { solid: false },
                bottom: { solid: true },
                left: { solid: true },
            },
        },
        {
            x: 300,
            y: 600,
            width: 200,
            height: 150,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: false },
                bottom: { solid: true },
                left: { solid: false },
            },
        },
        {
            x: 500,
            y: 600,
            width: 200,
            height: 150,
            color: "brown",
            borders: {
                top: { solid: true },
                right: { solid: false },
                bottom: { solid: true },
                left: { solid: false },
            },
            retract: "right",
            state: "closed"
        },
        {
            x: 700,
            y: 600,
            width: 250,
            height: 150,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: false },
                bottom: { solid: true },
                left: { solid: false },
            },
        },
        {
            x: 950,
            y: 600,
            width: 150,
            height: 150,
            color: "darkgreen",
            borders: {
                top: { solid: false },
                right: { solid: true },
                bottom: { solid: true },
                left: { solid: false },
            },
        },
        {
            x: 950,
            y: 200,
            width: 150,
            height: 400,
            color: "brown",
            borders: {
                top: { solid: false },
                right: { solid: true },
                bottom: { solid: false },
                left: { solid: true },
            },
            retract: "top",
            state: "closed"
        },
        {
            x: 950,
            y: 50,
            width: 150,
            height: 150,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: true },
                bottom: { solid: false },
                left: { solid: false },
            },
        },
        {
            x: 300,
            y: 50,
            width: 650,
            height: 150,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: false },
                bottom: { solid: true },
                left: { solid: false },
            },
        },
        {
            x: 100,
            y: 50,
            width: 550,
            height: 150,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: false },
                bottom: { solid: false },
                left: { solid: true },
            },
        },
        {
            x: 100,
            y: 200,
            width: 200,
            height: 50,
            color: "darkgreen",
            borders: {
                top: { solid: false },
                right: { solid: true },
                bottom: { solid: true },
                left: { solid: true },
            },
        },
        { x: 175, y: 150, width: 50, height: 50, color: "gold" }
    ],
    [
        // Background (no borders)
        { x: 0, y: 0, width: 1200, height: 800, color: "darkblue" },
        // Main platform
        {
            x: 100,
            y: 300,
            width: 400,
            height: 200,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: false },
                bottom: { solid: true },
                left: { solid: true },
            },
        },
        {
            x: 350,
            y: 300,
            width: 50,
            height: 200,
            color: "black",
            borders: {
                top: { solid: true },
                right: { solid: false },
                bottom: { solid: true },
                left: { solid: false },
            },
        },
        {
            x: 500,
            y: 300,
            width: 300,
            height: 200,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: true },
                bottom: { solid: true },
                left: { solid: false },
            },
        },
        { x: 650, y: 375, width: 50, height: 50, color: "gold" }
    ],
    [
        // Background (no borders)
        { x: 0, y: 0, width: 1200, height: 800, color: "darkblue" },
        // Main platform
        {
            x: 100,
            y: 300,
            width: 200,
            height: 200,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: true },
                bottom: { solid: false },
                left: { solid: true },
            },
        },
        {
            x: 100,
            y: 500,
            width: 200,
            height: 100,
            color: "darkgreen",
            borders: {
                top: { solid: false },
                right: { solid: true },
                bottom: { solid: false },
                left: { solid: true },
            },
        },
        {
            x: 100,
            y: 600,
            width: 200,
            height: 150,
            color: "darkgreen",
            borders: {
                top: { solid: false },
                right: { solid: false },
                bottom: { solid: true },
                left: { solid: true },
            },
        },
        {
            x: 300,
            y: 600,
            width: 200,
            height: 150,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: false },
                bottom: { solid: true },
                left: { solid: false },
            },
        },
        {
            x: 500,
            y: 600,
            width: 300,
            height: 150,
            color: "brown",
            borders: {
                top: { solid: true },
                right: { solid: true },
                bottom: { solid: true },
                left: { solid: false },
            },
            state: "closed",
            retract: "right"
        },
        {
            x: 800,
            y: 600,
            width: 200,
            height: 150,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: true },
                bottom: { solid: true },
                left: { solid: false },
            },
        },
        {
            x: 400,
            y: 600,
            width: 50,
            height: 150,
            color: "black",
            borders: {
                top: { solid: false },
                right: { solid: false },
                bottom: { solid: false },
                left: { solid: false },
            },
        },
        {
            x: 300,
            y: 600,
            width: 50,
            height: 150,
            color: "black",
            borders: {
                top: { solid: false },
                right: { solid: false },
                bottom: { solid: false },
                left: { solid: false },
            },
        },
        {
            x: 100,
            y: 500,
            width: 200,
            height: 50,
            color: "black",
            borders: {
                top: { solid: false },
                right: { solid: false },
                bottom: { solid: false },
                left: { solid: false },
            },
        },
        { x: 875, y: 650, width: 50, height: 50, color: "gold" }
    ],
    [
        // Background (no borders)
        { x: 0, y: 0, width: 1200, height: 800, color: "darkblue" },
        // Main platform
        {
            x: 100,
            y: 300,
            width: 650,
            height: 200,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: true },
                bottom: { solid: true },
                left: { solid: true },
            },
        },
        { x: 637, y: 362, width: 75, height: 75, color: "grey" },
        { x: 400, y: 375, width: 50, height: 50, color: "gold" },
    ],
        [
        // Background (no borders)
        { x: 0, y: 0, width: 1200, height: 800, color: "darkblue" },
        // Main platform
        {
            x: 100,
            y: 300,
            width: 200,
            height: 200,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: true },
                bottom: { solid: false },
                left: { solid: true },
            },
        },
        {
            x: 100,
            y: 500,
            width: 200,
            height: 100,
            color: "darkgreen",
            borders: {
                top: { solid: false },
                right: { solid: true },
                bottom: { solid: false },
                left: { solid: true },
            },
        },
        {
            x: 100,
            y: 600,
            width: 200,
            height: 150,
            color: "darkgreen",
            borders: {
                top: { solid: false },
                right: { solid: false },
                bottom: { solid: true },
                left: { solid: true },
            },
        },
        {
            x: 300,
            y: 600,
            width: 200,
            height: 150,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: false },
                bottom: { solid: true },
                left: { solid: false },
            },
        },
        {
            x: 500,
            y: 600,
            width: 300,
            height: 150,
            color: "brown",
            borders: {
                top: { solid: true },
                right: { solid: true },
                bottom: { solid: true },
                left: { solid: false },
            },
            state: "closed",
            retract: "right"
        },
        {
            x: 800,
            y: 600,
            width: 200,
            height: 150,
            color: "darkgreen",
            borders: {
                top: { solid: true },
                right: { solid: true },
                bottom: { solid: true },
                left: { solid: false },
            },
        },
        {
            x: 400,
            y: 600,
            width: 50,
            height: 150,
            color: "black",
            borders: {
                top: { solid: false },
                right: { solid: false },
                bottom: { solid: false },
                left: { solid: false },
            },
        },
        {
            x: 300,
            y: 600,
            width: 50,
            height: 150,
            color: "black",
            borders: {
                top: { solid: false },
                right: { solid: false },
                bottom: { solid: false },
                left: { solid: false },
            },
        },
        { x: 862, y: 638, width: 75, height: 75, color: "grey" },
        { x: 400, y: 200, width: 50, height: 50, color: "gold" }
    ]
];