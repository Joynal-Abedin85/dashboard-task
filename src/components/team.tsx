type Status = "completed" | "inprogress" | "pending";

type TeamMember = {
  name: string;
  role: string;
  status: Status;
};

const team: TeamMember[] = [
  { name: "Alexandra", role: "Working on GitHub Repo", status: "completed" },
  { name: "Edwin", role: "User Authentication", status: "inprogress" },
  { name: "Isaac", role: "Filter Functionality", status: "pending" },
  { name: "David", role: "Homepage Layout", status: "completed" },
];



export default function Team() {

const statusStyle: Record<Status, string> = {
  completed: "bg-green-100 text-green-600",
  inprogress: "bg-blue-100 text-blue-600",
  pending: "bg-yellow-100 text-yellow-600",
};

  return (
    <div className="p-6 rounded-xl">
      <div className="flex justify-between mb-4">
        <h3 className="font-semibold">Team Collaboration</h3>

        <button className="text-sm border px-3 py-1 rounded-full border-green-600 text-green-600">
          + Add Member
        </button>
      </div>

      <div className="space-y-4">
        {team.map((t, i) => (
          <div key={i} className="flex items-center justify-between">

            {/* Left side */}
            <div className="flex items-center gap-3">
              <img
                src={`https://i.pravatar.cc/40?img=${i + 10}`}
                className="w-8 h-8 rounded-full"
              />

              <div>
                <p className="text-sm font-medium">{t.name}</p>
                <p className="text-xs text-gray-400">{t.role}</p>
              </div>
            </div>

            {/* Right side status */}
            <span
              className={`text-xs px-3 py-1 rounded-full font-medium ${statusStyle[t.status]}`}
            >
              {t.status === "inprogress"
                ? "In Progress"
                : t.status.charAt(0).toUpperCase() + t.status.slice(1)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}