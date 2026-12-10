// Shortest-path helpers used by the map and by the Node tests.
// Same-floor edges use Euclidean distance. A floor change costs a fixed stair penalty.

const STAIR_COST = 300;

function edgeWeight(nodeA, nodeB) {
    if (!nodeA || !nodeB) return Infinity;
    if (nodeA.floor !== nodeB.floor) return STAIR_COST;
    return Math.sqrt(Math.pow(nodeA.x - nodeB.x, 2) + Math.pow(nodeA.y - nodeB.y, 2));
}

function buildGraph(building) {
    const graph = {};
    if (!building) return graph;

    const byId = {};
    building.nodes.forEach(node => {
        graph[node.id] = {};
        byId[node.id] = node;
    });

    building.links.forEach(([fromId, toId]) => {
        if (graph[fromId] && graph[toId]) {
            const dist = edgeWeight(byId[fromId], byId[toId]);
            graph[fromId][toId] = dist;
            graph[toId][fromId] = dist;
        }
    });

    return graph;
}

// Dijkstra. Returns { path, distance }. An unreachable end node yields an empty path.
function findShortestPath(graph, startId, endId) {
    const distances = {};
    const previous = {};
    const queue = new Set(Object.keys(graph));

    queue.forEach(node => distances[node] = Infinity);
    distances[startId] = 0;

    while (queue.size > 0) {
        let minNode = null;
        queue.forEach(node => {
            if (minNode === null || distances[node] < distances[minNode]) {
                minNode = node;
            }
        });

        if (distances[minNode] === Infinity || minNode === endId) break;

        queue.delete(minNode);

        for (let neighbor in graph[minNode]) {
            let alt = distances[minNode] + graph[minNode][neighbor];
            if (alt < distances[neighbor]) {
                distances[neighbor] = alt;
                previous[neighbor] = minNode;
            }
        }
    }

    if (distances[endId] === Infinity) return { path: [], distance: 0 };

    const path = [];
    let curr = endId;
    while (curr) {
        path.unshift(curr);
        curr = previous[curr];
    }

    return { path, distance: distances[endId] };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { STAIR_COST, edgeWeight, buildGraph, findShortestPath };
}
