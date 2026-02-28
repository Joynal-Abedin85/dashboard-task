import { FiCode, FiUserPlus, FiLayout, FiZap, FiGlobe } from "react-icons/fi";

const projects = [
  { name: "Develop API Endpoints", date: "Nov 20", icon: FiCode, color: "text-red-500" },
  { name: "Onboarding Flow", date: "Nov 21", icon: FiUserPlus, color: "text-blue-500" },
  { name: "Build Dashboard", date: "Nov 22", icon: FiLayout, color: "text-green-500" },
  { name: "Optimize Page Load", date: "Nov 23", icon: FiZap, color: "text-yellow-500" },
  { name: "Cross-Browser Testing", date: "Nov 24", icon: FiGlobe, color: "text-purple-500" },
];

export default function Projects() {
  return (
    <div className="p-6 rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-xl">Projects</h3>
        <button className="text-sm px-3 py-1 border border-green-600 text-green-600 rounded-full">
          + New
        </button>
      </div>

      <div className="space-y-3">
        {projects.map((p, i) => {
          const Icon = p.icon;
          return (
            <div
              key={i}
              className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg"
            >
              {/* Icon */}
              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-100">
                <Icon className={`w-4 h-4 ${p.color}`} />
              </div>

              {/* Text */}
              <div>
                <p className="text-sm font-medium">{p.name}</p>
                <span className="text-xs text-gray-400">{p.date}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}