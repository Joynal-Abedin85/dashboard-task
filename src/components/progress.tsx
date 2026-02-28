import { motion } from "framer-motion";

export default function Progress() {
  const radius = 42;
  const circumference = Math.PI * radius; // half circle

  const progress = 41;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="p-6  rounded-xl ">
      <h3 className="font-semibold text-gray-700 mb-6">
        Project Progress
      </h3>

      <div className="flex justify-center">
        <div className="relative w-60 h-34 overflow-hidden">

          <svg viewBox="0 0 100 50">

           
            <path
              d="M10 50 A40 40 0 0 1 90 50"
              fill="none"
              stroke="#d1d5db"
              strokeWidth="18"
              strokeDasharray="3 3"
            />

            {/* Progress */}
            <motion.path
              d="M10 50 A40 40 0 0 1 90 50"
              fill="none"
              stroke="#1f7a5c"
              strokeWidth="20"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.5 }}
            />
          </svg>

          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-2">
            <h2 className="text-3xl font-bold text-gray-800">41%</h2>
            <p className="text-xs text-gray-400">Project Ended</p>
          </div>

        </div>
      </div>

      {/* Legend */}
      <div className="flex justify-between mt-6 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          Completed
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-green-700 rounded-full"></span>
          In Progress
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 border border-gray-400 rounded-full"></span>
          Pending
        </div>
      </div>
    </div>
  );
}