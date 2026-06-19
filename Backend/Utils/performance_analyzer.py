import time


class PerformanceMetrics:
    """Track and analyze algorithm performance metrics."""

    def __init__(self):
        self.start_time = None
        self.end_time = None
        self.visited_count = 0
        self.path_length = 0
        self.total_cost = 0
        self.execution_time = 0

    def start(self):
        """Start timing."""
        self.start_time = time.time()

    def end(self):
        """End timing and calculate execution time."""
        self.end_time = time.time()
        self.execution_time = self.end_time - self.start_time

    def set_metrics(self, visited_nodes, path, cost):
        """Set all metrics from algorithm results."""
        self.visited_count = len(visited_nodes) if visited_nodes else 0
        self.path_length = len(path) if path else 0
        self.total_cost = cost if cost else 0

    def get_summary(self):
        """Get formatted metrics summary."""
        return {
            "visitedNodesCount": self.visited_count,
            "pathLength": self.path_length,
            "totalCost": round(self.total_cost, 2),
            "executionTimeMs": round(self.execution_time * 1000, 2),
            "efficiency": round(
                self.path_length / (self.visited_count + 1) * 100, 2
            ) if self.visited_count > 0 else 0,
        }


def compare_algorithms(results):
    """
    Compare results from multiple algorithm runs.
    Returns comparative analysis.
    """
    if not results:
        return None

    comparison = {
        "algorithms": {},
        "fastest": None,
        "shortest_path": None,
        "most_efficient": None,
    }

    fastest_time = float("inf")
    shortest_path_length = float("inf")
    best_efficiency = 0

    for algo_name, metrics in results.items():
        algo_metrics = metrics.get_summary()
        comparison["algorithms"][algo_name] = algo_metrics

        # Find fastest algorithm
        if algo_metrics["executionTimeMs"] < fastest_time:
            fastest_time = algo_metrics["executionTimeMs"]
            comparison["fastest"] = algo_name

        # Find shortest path
        if algo_metrics["pathLength"] > 0 and algo_metrics["pathLength"] < shortest_path_length:
            shortest_path_length = algo_metrics["pathLength"]
            comparison["shortest_path"] = algo_name

        # Find most efficient (best ratio of path to visited)
        if algo_metrics["efficiency"] > best_efficiency:
            best_efficiency = algo_metrics["efficiency"]
            comparison["most_efficient"] = algo_name

    return comparison
