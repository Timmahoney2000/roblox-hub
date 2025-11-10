import { useState } from "react";

export default function PlayerSearch() {
  const [player, setPlayer] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Searching for player: ${player}`);
    // Here you can integrate Roblox API later
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white">
      <h1 className="text-4xl font-bold mb-6">Player Search</h1>
      <form onSubmit={handleSearch} className="flex flex-col items-center gap-4">
        <input
          type="text"
          value={player}
          onChange={(e) => setPlayer(e.target.value)}
          placeholder="Enter player username"
          className="px-4 py-2 rounded-lg text-black w-64"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition"
        >
          Search
        </button>
      </form>
    </div>
  );
}
