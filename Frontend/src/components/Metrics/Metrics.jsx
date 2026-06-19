import "./Metrics.css";

function Metrics({

  algorithm,

  visitedNodes,

  pathLength,

  totalCost,

  isTSP = false,

  waypointCount = 0

}) {

  return (

    <div className="metrics">

      <h3>
        Metrics
      </h3>

      <p>

        <strong>
          Algorithm:
        </strong>

        {" "}
        {algorithm}
        {isTSP && ` (TSP)`}

      </p>

      {isTSP && (
        <p>

          <strong>
            Waypoints:
          </strong>

          {" "}
          {waypointCount}

        </p>
      )}

      <p>

        <strong>
          Visited Nodes:
        </strong>

        {" "}
        {visitedNodes}

      </p>

      <p>

        <strong>
          Path Length:
        </strong>

        {" "}
        {pathLength}

      </p>

      <p>

        <strong>
          Total Cost:
        </strong>

        {" "}
        {totalCost}

      </p>

    </div>

  );

}

export default Metrics;