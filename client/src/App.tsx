import { useQuery } from "@tanstack/react-query";

function App() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["health"],
    queryFn: async () => {
      const res = await fetch("/api/health");
      if (!res.ok) throw new Error("Health check failed");
      return res.json();
    },
  });

  return (
    <div>
      <h1>Score Tracker</h1>
      {isLoading && <p>Loading…</p>}
      {error && <p>Error: {error.message}</p>}
      {data && <p>Server OK: {data.ok.toString()}</p>}
    </div>
  );
}

export default App;
