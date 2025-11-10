export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white">
      <h1 className="text-5xl font-bold mb-6">Welcome to Roblox Hub</h1>
      <p className="text-lg mb-6 max-w-xl text-center">
        Explore Roblox players, see what games they play, and check who's online!
      </p>
      <a
        href="/players"
        className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition"
      >
        Search Players
      </a>
    </div>
  );
}
