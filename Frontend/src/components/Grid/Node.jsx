import "./Grid.css";

function Node({
  node,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
  mode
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

  const weightedStyle =
    weight > 1 &&
    !isStart &&
    !isEnd &&
    !isWall
      ? {
          backgroundColor: `hsl(${270 - Math.min(weight, 25) * 3}, 72%, ${Math.max(32, 64 - weight)}%)`
        }
      : undefined;


  return (
    <div
      id={`node-${row}-${col}`}

      className={`node ${extraClass} node-mode-${mode}`}

      style={weightedStyle}

      title={
        isStart
          ? "Start node"
          : isEnd
            ? "End node"
            : weight > 1
              ? `Weight ${weight}`
              : ""
      }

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

