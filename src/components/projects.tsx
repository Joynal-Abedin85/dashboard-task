const projects = [
  "Develop API Endpoints",
  "Onboarding Flow",
  "Build Dashboard",
  "Optimize Page Load",
  "Cross-Browser Testing",
];

export default function Projects() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-[0px_10px_30px_rgba(0,0,0,0.06)]">
      <h3 className="font-semibold text-xl mb-4">Project</h3>

      <div className="space-y-3">
        {projects.map((p, i) => (
          <div key={i} className="flex justify-between">
            <p className="text-sm">{p}</p>

            <span className="text-xs text-gray-400">Nov {20 + i}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
