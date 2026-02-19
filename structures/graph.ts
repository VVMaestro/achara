export class Graph<T> {
  private adjacencyList: Map<T, Set<T>>;

  constructor() {
    this.adjacencyList = new Map();
  }

  /**
   * Добавляет вершину в граф
   */
  addVertex(vertex: T): Graph<T> {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, new Set());
    }
    return this;
  }

  /**
   * Добавляет направленное ребро от вершины `from` к вершине `to`.
   * Если вершины не существуют, они будут созданы.
   */
  addEdge(from: T, to: T): Graph<T> {
    this.addVertex(from).addVertex(to);
    this.adjacencyList.get(from)!.add(to);
    return this;
  }

  /**
   * Добавляет ненаправленное (двустороннее) ребро между вершинами `a` и `b`.
   */
  addUndirectedEdge(a: T, b: T): Graph<T> {
    this.addEdge(a, b).addEdge(b, a);
    return this;
  }

  /**
   * Удаляет вершину и все связанные с ней рёбра
   */
  removeVertex(vertex: T): boolean {
    if (!this.adjacencyList.has(vertex)) {
      return false;
    }
    // Удаляем все упоминания вершины в списках смежности других вершин
    for (const [v, neighbors] of this.adjacencyList.entries()) {
      if (neighbors.has(vertex)) {
        neighbors.delete(vertex);
      }
    }
    this.adjacencyList.delete(vertex);
    return true;
  }

  /**
   * Удаляет направленное ребро от `from` к `to`
   */
  removeEdge(from: T, to: T): boolean {
    const neighbors = this.adjacencyList.get(from);
    if (neighbors && neighbors.has(to)) {
      neighbors.delete(to);
      return true;
    }
    return false;
  }

  /**
   * Возвращает множество соседей вершины (вершины, достижимые по исходящим рёбрам)
   */
  getNeighbors(vertex: T): Set<T> {
    return new Set(this.adjacencyList.get(vertex) || []);
  }

  /**
   * Проверяет, существует ли вершина
   */
  hasVertex(vertex: T): boolean {
    return this.adjacencyList.has(vertex);
  }

  /**
   * Проверяет, существует ли направленное ребро от `from` к `to`
   */
  hasEdge(from: T, to: T): boolean {
    return this.adjacencyList.get(from)?.has(to) || false;
  }

  /**
   * Возвращает список всех вершин графа
   */
  getVertices(): T[] {
    return Array.from(this.adjacencyList.keys());
  }

  /**
   * Возвращает количество вершин
   */
  getVertexCount(): number {
    return this.adjacencyList.size;
  }

  /**
   * Возвращает количество вершин (алиас для getVertexCount)
   */
  size(): number {
    return this.getVertexCount();
  }

  /**
   * Возвращает общее количество рёбер (направленных)
   */
  getEdgeCount(): number {
    let count = 0;
    for (const neighbors of this.adjacencyList.values()) {
      count += neighbors.size;
    }
    return count;
  }

  /**
   * Обход в глубину (DFS) начиная с указанной вершины.
   * Возвращает массив вершин в порядке посещения.
   */
  depthFirstSearch(startVertex: T): T[] {
    const visited = new Set<T>();
    const result: T[] = [];
    const stack: T[] = [startVertex];

    while (stack.length > 0) {
      const vertex = stack.pop()!;
      if (!visited.has(vertex)) {
        visited.add(vertex);
        result.push(vertex);
        const neighbors = this.getNeighbors(vertex);
        // Добавляем соседей в стек (обратный порядок для сохранения естественного порядка)
        Array.from(neighbors).reverse().forEach(neighbor => {
          if (!visited.has(neighbor)) {
            stack.push(neighbor);
          }
        });
      }
    }
    return result;
  }

  /**
   * Обход в ширину (BFS) начиная с указанной вершины.
   * Возвращает массив вершин в порядке посещения.
   */
  breadthFirstSearch(startVertex: T): T[] {
    const visited = new Set<T>();
    const result: T[] = [];
    const queue: T[] = [startVertex];

    while (queue.length > 0) {
      const vertex = queue.shift()!;
      if (!visited.has(vertex)) {
        visited.add(vertex);
        result.push(vertex);
        const neighbors = this.getNeighbors(vertex);
        neighbors.forEach(neighbor => {
          if (!visited.has(neighbor)) {
            queue.push(neighbor);
          }
        });
      }
    }
    return result;
  }

  /**
   * Проверяет, является ли граф пустым (не содержит вершин)
   */
  isEmpty(): boolean {
    return this.adjacencyList.size === 0;
  }

  /**
   * Очищает граф, удаляя все вершины и рёбра
   */
  clear(): void {
    this.adjacencyList.clear();
  }
}