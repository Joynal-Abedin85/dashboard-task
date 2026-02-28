import { motion } from "framer-motion";

export default function Progress() {
  return (
    <div className=" p-6  rounded-xl ">
      <h3 className="font-semibold mb-6">Project Progress</h3>

      <div className="flex justify-center">
        <div className="relative w-32 h-32">
          <svg viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="#eee"
              strokeWidth="10"
              fill="none"
            />

            <motion.circle
              cx="50"
              cy="50"
              r="40"
              stroke="#16a34a"
              strokeWidth="10"
              fill="none"
              strokeDasharray="251"
              strokeDashoffset="150"
              initial={{ strokeDashoffset: 251 }}
              animate={{ strokeDashoffset: 150 }}
              transition={{ duration: 1.5 }}
            />
          </svg>

          <div className="absolute inset-0 flex items-center justify-center font-bold text-xl">
            41%
          </div>
        </div>
      </div>
    </div>
  );
}
