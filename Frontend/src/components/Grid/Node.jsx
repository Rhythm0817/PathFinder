import "./Grid.css";

function Node({
  node,
  onMouseDown,
  onMouseEnter,
  onMouseUp
}) {

  const {
    row,
    col,

    isStart,
    isEnd,
    isWall,

    weight
  } = node;


  let extraClass = "";


  // START NODE
  if (isStart) {
    extraClass = "node-start";
  }

  // END NODE
  else if (isEnd) {
    extraClass = "node-end";
  }

  // WALL NODE
  else if (isWall) {
    extraClass = "node-wall";
  }

  // WEIGHTED NODE
  else if (weight > 1) {
    extraClass = "node-weight";
  }


  return (
    <div
      id={`node-${row}-${col}`}

      className={`node ${extraClass}`}

      onMouseDown={() =>
        onMouseDown(row, col)
      }

      onMouseEnter={() =>
        onMouseEnter(row, col)
      }

      onMouseUp={() =>
        onMouseUp()
      }
    >

      {/* Optional Weight Display */}
      {
        weight > 1 &&
        !isWall &&
        !isStart &&
        !isEnd && (
          <span className="weight-text">
            {weight}
          </span>
        )
      }

    </div>
  );
}

export default Node;

