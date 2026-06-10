function SpeedSelector({

  speed,

  setSpeed

}) {

  return (

    <div className="control-group">

      <label>

        Animation Speed

      </label>

      <select

        value={speed}

        onChange={(event) =>
          setSpeed(
            event.target.value
          )
        }

      >

        <option value="slow">
          Slow
        </option>

        <option value="medium">
          Medium
        </option>

        <option value="fast">
          Fast
        </option>

      </select>

    </div>

  );
}

export default SpeedSelector;