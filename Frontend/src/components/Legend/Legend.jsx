import "./Legend.css";

function Legend() {

  const items = [

    {
      label: "Start Node",
      className: "node-start"
    },

    {
      label: "End Node",
      className: "node-end"
    },

    {
      label: "Wall",
      className: "node-wall"
    },

    {
      label: "Weighted Node",
      className: "node-weight"
    },

    {
      label: "Visited",
      className: "node-visited"
    },

    {
      label: "Shortest Path",
      className: "node-shortest-path"
    }

  ];

  return (

    <div className="legend">

      <h3>
        Legend
      </h3>

      {

        items.map((item) => (

          <div

            key={item.label}

            className="legend-item"

          >

            <div

              className={`
                legend-color
                ${item.className}
              `}

            />

            <span>
              {item.label}
            </span>

          </div>

        ))

      }

    </div>

  );

}

export default Legend;
