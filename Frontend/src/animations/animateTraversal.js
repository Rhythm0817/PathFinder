import { getSpeedDelay }
  from "../utils/animationUtils";

export function animateTraversal(

  visitedNodes,

  shortestPath,

  animatePath,

  speed = "medium"

) {

  const delay =
    getSpeedDelay(speed);

  if (!visitedNodes || visitedNodes.length === 0) {
    // If no visited nodes, just animate the path
    if (shortestPath && shortestPath.length > 0) {
      animatePath(shortestPath, speed);
    }
    return;
  }

  const lastVisitedIndex = visitedNodes.length - 1;

  for (

    let i = 0;

    i < visitedNodes.length;

    i++

  ) {

    setTimeout(() => {

      const [

        row,

        col

      ] = visitedNodes[i];

      const nodeElement =
        document.getElementById(
          `node-${row}-${col}`
        );

      if (

        nodeElement &&

        !nodeElement.classList.contains(
          "node-start"
        ) &&

        !nodeElement.classList.contains(
          "node-end"
        )

      ) {

        nodeElement.classList.add(
          "node-visited"
        );
      }

      // After all visited nodes are animated, animate the path
      if (i === lastVisitedIndex) {
        setTimeout(() => {
          animatePath(shortestPath, speed);
        }, delay);
      }

    }, delay * i);

  }

}