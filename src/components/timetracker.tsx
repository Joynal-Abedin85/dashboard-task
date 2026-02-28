export default function TimeTracker() {
  return (
    <div className="bg-green-900 text-white p-6 rounded-xl shadow">
      <p className="text-sm mb-3">Time Tracker</p>

      <h1 className="text-3xl font-bold">01:24:08</h1>

      <div className="flex gap-3 mt-4">
        <button className="bg-green-600 px-4 py-2 rounded">▶</button>

        <button className="bg-red-500 px-4 py-2 rounded">■</button>
      </div>
    </div>
  );
}
