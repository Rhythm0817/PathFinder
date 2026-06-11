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

  for (

    let i = 0;

    i < visitedNodes.length;

    i++

  ) {

    if (i === visitedNodes.length - 1) {

      setTimeout(() => {

        animatePath(
          shortestPath,
          speed
        );

      }, delay * i);

      return;
    }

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

    }, delay * i);

  }

}