export function animatePath(shortestPath) {

  for (let i = 0; i < shortestPath.length; i++) {

    setTimeout(() => {

      const [row, col] = shortestPath[i];

      const node = document.getElementById(
        `node-${row}-${col}`
      );

      if (
        node &&
        !node.classList.contains("node-start") &&
        !node.classList.contains("node-end")
      ) {
        node.classList.add("node-path");
      }

    }, 40 * i);
  }
}

