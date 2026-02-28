export default function TimeTracker() {
  return (
    <div
      className="relative h-full text-white p-6 rounded-xl shadow flex flex-col items-center justify-center text-center"
      style={{
        backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG81AsWLQBC4WRZrriz_yVFmgx2d_2yu4Dxg&s')", // তোমার image path
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* overlay for better text visibility */}
      <div className="absolute inset-0 bg-green-900/70 rounded-xl"></div>

      <div className="relative z-10 flex flex-col items-center">
        <p className="text-sm mb-2">Time Tracker</p>

        <h1 className="text-4xl font-bold">01:24:08</h1>

        <div className="flex gap-4 mt-5">
          <button className="bg-white text-black px-2 py-2 rounded-full">
            ▶
          </button>

          <button className="bg-white text-red-500 px-3 py-2 rounded-full">
            ■
          </button>
        </div>
      </div>
    </div>
  );
}