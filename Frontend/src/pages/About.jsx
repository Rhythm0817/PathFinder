import "./About.css";

function About() {

  return (

    <div className="about-page">

      <h1>
        Graph Pathfinding Visualizer
      </h1>

      <p>

        This project visualizes how
        graph traversal and pathfinding
        algorithms explore a grid and
        discover routes between nodes.

      </p>

      <h2>
        Implemented Algorithms
      </h2>

      <ul>

        <li>
          Breadth First Search (BFS)
        </li>

        <li>
          Depth First Search (DFS)
        </li>

        <li>
          Dijkstra's Algorithm
        </li>

        <li>
          A* Search Algorithm
        </li>

      </ul>

      <h2>
        Features
      </h2>

      <ul>

        <li>
          Interactive grid
        </li>

        <li>
          Wall placement
        </li>

        <li>
          Weighted nodes
        </li>

        <li>
          Adjustable animation speed
        </li>

        <li>
          Real-time path visualization
        </li>

      </ul>

      <h2>
        Technology Stack
      </h2>

      <ul>

        <li>
          React
        </li>

        <li>
          FastAPI
        </li>

        <li>
          Python
        </li>

        <li>
          JavaScript
        </li>

      </ul>

    </div>

  );

}

export default About;