const test = require('node:test');
const assert = require('node:assert/strict');
const { STAIR_COST, buildGraph, findShortestPath } = require('../routing.js');
const { CAMPUS_DATA, GraphData, initGraphData } = require('../data.js');

function routeCost(graph, path) {
    let total = 0;
    for (let i = 1; i < path.length; i++) {
        const step = graph[path[i - 1]][path[i]];
        assert.equal(typeof step, 'number');
        total += step;
    }
    return total;
}

function assertRoute(graph, startId, endId, expectedPath) {
    const result = findShortestPath(graph, startId, endId);
    assert.deepEqual(result.path, expectedPath);
    assert.equal(result.path[0], startId);
    assert.equal(result.path[result.path.length - 1], endId);
    assert.ok(Math.abs(result.distance - routeCost(graph, expectedPath)) < 1e-9);
    return result;
}

test('edge weights are symmetric Euclidean distances, with a fixed stair cost', () => {
    const graph = buildGraph({
        nodes: [
            { id: 'a', floor: 'G', x: 0, y: 0 },
            { id: 'b', floor: 'G', x: 3, y: 4 },
            { id: 'up', floor: '1', x: 3, y: 4 }
        ],
        links: [
            ['a', 'b'],
            ['b', 'up'],
            ['a', 'missing']
        ]
    });

    assert.equal(graph.a.b, 5);
    assert.equal(graph.b.a, 5);
    assert.equal(graph.b.up, STAIR_COST);
    assert.equal(graph.up.b, STAIR_COST);
    assert.equal(graph.a.up, undefined);
    assert.equal(graph.a.missing, undefined);
    assert.deepEqual(buildGraph(undefined), {});
});

test('findShortestPath chooses the cheaper route and handles trivial graphs', () => {
    const graph = {
        a: { b: 1, c: 10 },
        b: { a: 1, d: 1 },
        c: { a: 10, d: 10 },
        d: { b: 1, c: 10 },
        alone: {}
    };

    assert.deepEqual(findShortestPath(graph, 'a', 'd'), { path: ['a', 'b', 'd'], distance: 2 });
    assert.deepEqual(findShortestPath(graph, 'a', 'a'), { path: ['a'], distance: 0 });
    assert.deepEqual(findShortestPath(graph, 'a', 'alone'), { path: [], distance: 0 });
    assert.deepEqual(findShortestPath(graph, 'missing', 'd'), { path: [], distance: 0 });
});

test('IT Block routes use hallways and the cheaper stairwell', () => {
    const graph = buildGraph(CAMPUS_DATA.buildings.IT_BLOCK);

    assertRoute(graph, 'gate_1', 'it_lab_1', ['gate_1', 'g_c1', 'g_c2', 'g_r1', 'it_lab_1']);

    const libraryViaEast = ['gate_1', 'g_c1', 'g_c3', 'g_s2', 'f1_s2', 'f1_c3', 'library_1'];
    const libraryViaMain = ['gate_1', 'g_c1', 'staircase_1_g', 'staircase_1_1', 'f1_c1', 'f1_c3', 'library_1'];
    const library = assertRoute(graph, 'gate_1', 'library_1', libraryViaEast);
    assert.ok(library.distance < routeCost(graph, libraryViaMain));

    const labViaMain = ['gate_1', 'g_c1', 'staircase_1_g', 'staircase_1_1', 'f2_s1', 'f2_c1', 'f2_c2', 'f2_l1'];
    const labViaEast = ['gate_1', 'g_c1', 'g_c3', 'g_s2', 'f1_s2', 'f2_s2', 'f2_c1', 'f2_c2', 'f2_l1'];
    const lab = assertRoute(graph, 'gate_1', 'f2_l1', labViaMain);
    assert.ok(lab.distance < routeCost(graph, labViaEast));

    assert.deepEqual(findShortestPath(graph, 'gate_1', 'env_g_w1'), { path: [], distance: 0 });
});

test('initGraphData publishes the IT Block graph the page searches', () => {
    const before = JSON.parse(JSON.stringify(GraphData));
    initGraphData('missing');
    assert.deepEqual(GraphData, before);

    initGraphData('IT_BLOCK');
    assert.equal(GraphData.gate_1.g_c1, 150);
    assert.equal(GraphData.g_c1.gate_1, 150);
    assert.equal(GraphData.staircase_1_g.staircase_1_1, STAIR_COST);
    assert.deepEqual(GraphData.env_g_w1, {});
    assert.deepEqual(GraphData, buildGraph(CAMPUS_DATA.buildings.IT_BLOCK));
});
