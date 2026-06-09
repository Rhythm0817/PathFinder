const BASE_URL = "http://127.0.0.1:8000";


export async function runBFS(grid, start, end) {

  const response = await fetch(`${BASE_URL}/bfs`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      grid,
      start,
      end
    })
  });

  const data = await response.json();

  return data;
}


export async function runDFS(grid, start, end) {

  const response = await fetch(
    `${BASE_URL}/dfs`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        grid,
        start,
        end
      })
    }
  );

  const data = await response.json();

  return data;
}

export async function runDijkstra(
  grid,
  start,
  end
) {

  const response = await fetch(
    `${BASE_URL}/dijkstra`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        grid,
        start,
        end
      })
    }
  );

  const data = await response.json();

  return data;
}

export async function runAStar(
  grid,
  start,
  end
) {

  const response = await fetch(
    `${BASE_URL}/astar`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        grid,
        start,
        end
      })
    }
  );

  const data = await response.json();

  return data;
}


