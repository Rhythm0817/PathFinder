export function animateTraversal(
  visitedNodes,
  shortestPath,
  animatePath
) {

  for (let i = 0; i < visitedNodes.length; i++) {

    // After traversal finishes
    if (i === visitedNodes.length) {

      setTimeout(() => {
        animatePath(shortestPath);
      }, 15 * i);

      return;
    }

    setTimeout(() => {

      const [row, col] = visitedNodes[i];

      const node = document.getElementById(
        `node-${row}-${col}`
      );

      if (
        node &&
        !node.classList.contains("node-start") &&
        !node.classList.contains("node-end")
      ) {
        node.classList.add("node-visited");
      }

    }, 15 * i);
  }
}

