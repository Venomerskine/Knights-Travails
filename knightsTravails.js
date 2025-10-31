export function knightShortestPath(boardSize, start, dest) {
    // 1. Knight's 8 possible moves (dx, dy)
    const moves = [
        [1, 2], [1, -2], [-1, 2], [-1, -2],
        [2, 1], [2, -1], [-2, 1], [-2, -1]
    ];

    const isValid = (x, y) => {
        return x >= 0 && x < boardSize && y >= 0 && y < boardSize;
    };


    const getKey = (x, y) => `${x},${y}`;
    const [startX, startY] = start;
    const [destX, destY] = dest;

    if (!isValid(startX, startY) || !isValid(destX, destY)) {
        return { minMoves: -1, path: [] };
    }
    if (startX === destX && startY === destY) {
        return { minMoves: 0, path: [start] };
    }

    const queue = [[startX, startY, 0]];

    const visited = new Set([getKey(startX, startY)]);

    // Predecessor Map: Stores the 'parent' of a square for path reconstruction
    // Key: current square key, Value: parent square key
    const predecessor = {};

    let minMoves = -1;
    let finalKey = null;

    // Main BFS Loop
    while (queue.length > 0) {
        const [currentX, currentY, currentMoves] = queue.shift();
        const currentKey = getKey(currentX, currentY);

        // Goal Check
        if (currentX === destX && currentY === destY) {
            minMoves = currentMoves;
            finalKey = currentKey;
            break; 
        }

        // Explore 8 neighbors
        for (const [dx, dy] of moves) {
            const nextX = currentX + dx;
            const nextY = currentY + dy;
            const nextKey = getKey(nextX, nextY);

            // Check boundary and visited status
            if (isValid(nextX, nextY) && !visited.has(nextKey)) {
                // Update structures
                visited.add(nextKey);
                predecessor[nextKey] = currentKey; // Record the path
                queue.push([nextX, nextY, currentMoves + 1]);
            }
        }
    }

    // Path Reconstruction (if destination was reached)
    const path = [];
    if (minMoves !== -1) {
        let currentPathKey = finalKey;
        while (currentPathKey) {
            const [x, y] = currentPathKey.split(',').map(Number);
            path.push([x, y]);
            currentPathKey = predecessor[currentPathKey];

            // Stop condition: The start node has no predecessor in the map
            if (x === startX && y === startY) break;
        }
        // The path is built backward, so reverse it to get start -> end
        path.reverse();
    }

    return { minMoves, path };
}

