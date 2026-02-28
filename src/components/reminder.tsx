export default function Reminders() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-[0px_10px_30px_rgba(0,0,0,0.06)]">
      <h3 className="font-semibold mb-4">Reminders</h3>

      <h4 className="font-semibold text-lg">Meeting with Arc Company</h4>

      <p className="text-sm text-gray-500">Time : 02:00 pm - 04:00 pm</p>

      <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg">
        Start Meeting
      </button>
    </div>
  );
}
