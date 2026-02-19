import {Graph} from '../structures/graph';

describe('Graph: ', () => {
  let graph: Graph<string>;

  beforeEach(() => {
    graph = new Graph<string>();
  });

  test('Should add a vertex', () => {
    graph.addVertex('A');
    expect(graph.hasVertex('A')).toBeTruthy();
    expect(graph.size()).toBe(1);
  });

  test('Should not duplicate vertices', () => {
    graph.addVertex('A').addVertex('A');
    expect(graph.size()).toBe(1);
  });

  test('Should add a directed edge', () => {
    graph.addEdge('A', 'B');
    expect(graph.hasVertex('A')).toBeTruthy();
    expect(graph.hasVertex('B')).toBeTruthy();
    expect(graph.hasEdge('A', 'B')).toBeTruthy();
    expect(graph.hasEdge('B', 'A')).toBeFalsy();
    expect(graph.getEdgeCount()).toBe(1);
  });

  test('Should add an undirected edge', () => {
    graph.addUndirectedEdge('A', 'B');
    expect(graph.hasEdge('A', 'B')).toBeTruthy();
    expect(graph.hasEdge('B', 'A')).toBeTruthy();
    expect(graph.getEdgeCount()).toBe(2);
  });

  test('Should return neighbors of a vertex', () => {
    graph.addEdge('A', 'B');
    graph.addEdge('A', 'C');
    const neighbors = graph.getNeighbors('A');
    expect(neighbors.has('B')).toBeTruthy();
    expect(neighbors.has('C')).toBeTruthy();
    expect(neighbors.size).toBe(2);
  });

  test('Should remove a vertex and its edges', () => {
    graph.addEdge('A', 'B');
    graph.addEdge('B', 'C');
    expect(graph.removeVertex('B')).toBeTruthy();
    expect(graph.hasVertex('B')).toBeFalsy();
    expect(graph.hasEdge('A', 'B')).toBeFalsy();
    expect(graph.hasEdge('B', 'C')).toBeFalsy();
    expect(graph.size()).toBe(2);
    expect(graph.getEdgeCount()).toBe(0);
  });

  test('Should return false when removing non‑existent vertex', () => {
    expect(graph.removeVertex('X')).toBeFalsy();
  });

  test('Should remove a directed edge', () => {
    graph.addEdge('A', 'B');
    expect(graph.removeEdge('A', 'B')).toBeTruthy();
    expect(graph.hasEdge('A', 'B')).toBeFalsy();
    expect(graph.hasVertex('A')).toBeTruthy();
    expect(graph.hasVertex('B')).toBeTruthy();
  });

  test('Should return false when removing non‑existent edge', () => {
    expect(graph.removeEdge('A', 'B')).toBeFalsy();
  });

  test('Should return all vertices', () => {
    graph.addVertex('A');
    graph.addVertex('B');
    const vertices = graph.getVertices();
    expect(vertices).toContain('A');
    expect(vertices).toContain('B');
    expect(vertices.length).toBe(2);
  });

  test('Depth‑first search (DFS)', () => {
    graph.addEdge('A', 'B');
    graph.addEdge('A', 'C');
    graph.addEdge('B', 'D');
    graph.addEdge('C', 'E');
    const dfsResult = graph.depthFirstSearch('A');
    // Порядок может варьироваться, но все вершины должны быть посещены
    expect(dfsResult.sort()).toEqual(['A', 'B', 'C', 'D', 'E'].sort());
    expect(dfsResult[0]).toBe('A');
  });

  test('Breadth‑first search (BFS)', () => {
    graph.addEdge('A', 'B');
    graph.addEdge('A', 'C');
    graph.addEdge('B', 'D');
    graph.addEdge('C', 'E');
    const bfsResult = graph.breadthFirstSearch('A');
    // BFS посещает вершины по уровням: A, затем B и C, затем D и E
    expect(bfsResult[0]).toBe('A');
    expect(bfsResult.slice(1, 3).sort()).toEqual(['B', 'C'].sort());
    expect(bfsResult.slice(3).sort()).toEqual(['D', 'E'].sort());
  });

  test('Should be empty when no vertices', () => {
    expect(graph.isEmpty()).toBeTruthy();
    graph.addVertex('A');
    expect(graph.isEmpty()).toBeFalsy();
  });

  test('Should clear the graph', () => {
    graph.addEdge('A', 'B');
    graph.addEdge('B', 'C');
    graph.clear();
    expect(graph.isEmpty()).toBeTruthy();
    expect(graph.getEdgeCount()).toBe(0);
  });

  test('Size should return vertex count', () => {
    graph.addVertex('A');
    graph.addVertex('B');
    expect(graph.size()).toBe(2);
  });
});