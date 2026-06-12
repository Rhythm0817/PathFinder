export function clearTraversal() {

  const visitedNodes =
    document.querySelectorAll(".node-visited");

  const pathNodes =
    document.querySelectorAll(".node-shortest-path");


  // Remove visited animation
  visitedNodes.forEach(node => {
    node.classList.remove("node-visited");
  });


  // Remove shortest path animation
  pathNodes.forEach(node => {
    node.classList.remove("node-shortest-path");
  });
}


export function resetEntireGrid(grid) {

  clearTraversal();

  return grid.map(row =>
    row.map(node => ({

      ...node,

      isWall: false,
      isVisited: false,
      isPath: false,

      distance: Infinity,
      previousNode: null
    }))
  );
}
