import { getSpeedDelay }
  from "../utils/animationUtils";

export function animatePath(

  shortestPath,

  speed = "medium"

) {

  const delay =
    getSpeedDelay(speed);

  if (!shortestPath || shortestPath.length === 0) {
    console.log("No path found");
    return;
  }

  for (

    let i = 0;

    i < shortestPath.length;

    i++

  ) {

    setTimeout(() => {

      const [

        row,

        col

      ] = shortestPath[i];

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

        nodeElement.classList.remove(
          "node-visited"
        );

        nodeElement.classList.add(
          "node-shortest-path"
        );
      }

    }, delay * i);

  }

}